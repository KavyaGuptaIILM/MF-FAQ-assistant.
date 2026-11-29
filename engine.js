// Facts-only FAQ engine: PII guard -> advice/performance refusal -> scope check -> retrieval (BM25 + metadata boosts) -> extractive answer + one citation.
(function (root) {
  const C = (typeof module !== "undefined") ? require("./corpus.js") : root;
  const { SOURCES, SCHEMES, CHUNKS, LAST_UPDATED } = C;
  const SRC = Object.fromEntries(SOURCES.map(s => [s.id, s]));

  // ---------- 1. PII guard (nothing is stored; the message is not echoed back) ----------
  const PII = [
    { kind: "PAN", re: /\b[a-z]{5}\s?[0-9]{4}\s?[a-z]\b/i },
    { kind: "Aadhaar", re: /\b[2-9]\d{3}[\s-]?\d{4}[\s-]?\d{4}\b/ },
    { kind: "email", re: /[\w.+-]+@[\w-]+\.[\w.-]+/ },
    { kind: "phone", re: /(\+?91[\s-]?)?\b[6-9]\d{4}[\s-]?\d{5}\b/ },
    { kind: "OTP", re: /\botp\b[^a-z]{0,12}\d{4,8}|\b\d{4,8}\b[^a-z]{0,12}\botp\b/i },
    { kind: "account/folio number", re: /\b(folio|account|a\/c|acct|bank)\s*(no\.?|number|num|#)?\s*[:#-]?\s*\d{5,}/i },
    { kind: "long ID number", re: /\b\d{9,18}\b/ }
  ];

  // ---------- 2. Intent rules ----------
  const ADVICE = [
    /\bshould (i|we)\b/, /\bshall i\b/, /\bcan i (buy|sell|invest)\b/, /\brecommend/, /\bsuggest/, /\badvi[cs]e\b/,
    /\bbest\b/, /\bbetter\b/, /\bworth\b/, /\bgood (fund|scheme|investment|time|option|choice|idea)\b/, /\bis (it|this|.*fund) good\b/,
    /\bwhich (fund|scheme|one|plan) (is|to|should)\b/, /\bportfolio\b/, /\ballocat/, /\bhow much (should|to|do i need to) invest\b/,
    /\b(right|suitable|ideal) for me\b/, /\bsafe(st)?\b/, /\b(buy|sell|redeem|exit|invest) (now|today|this (week|month|year))\b/,
    /\bpredict/, /\bwill (it|the fund|nav|this) (go|rise|grow|fall|crash|increase|drop)/, /\bforecast\b/, /\btarget price\b/,
    /\bkya (mujhe|main)\b/, /\b(lena|lu|lun|lagau|lagana|bechna|bechu) chahiye\b/, /\bachha hai\b/, /\bbehtar\b/
  ];
  const PERF = [
    /\breturns?\b/, /\bcagr\b/, /\bxirr\b/, /\bperform/, /\bhow much (will|would|can) i (get|earn|make)\b/, /\boutperform/,
    /\bbeat (the )?(benchmark|index|market)/, /\balpha\b/, /\bgrowth rate\b/, /\bpast \d+ ?(year|yr)/, /\b(1|3|5|10)[- ]?(y|yr|year)s? (return|performance)/,
    /\bnav\b/, /\bprofit\b/, /\bkitna (return|milega|kamaunga)\b/
  ];
  const OTHER_AMC = /\b(sbi|icici|axis|nippon|kotak|parag parikh|ppfas|mirae|uti|quant|dsp|tata|aditya birla|absl|motilal|franklin|canara|bandhan|edelweiss|invesco|hsbc|navi|groww mutual|groww mf|zerodha fund)\b/;
  const OTHER_HDFC = /\bhdfc (small ?cap|balanced advantage|liquid|index|nifty|sensex|gold|silver|focused|value|multi ?cap|large (and|&) mid|hybrid|debt|gilt|arbitrage|infrastructure|defence|pharma|banking|business cycle|mnc|retirement|children|equity savings|dynamic)/;

  const TOPICS = {
    expense: [/expense ratio/, /\bter\b/, /\bexpenses?\b/, /\bcharges?\b/, /\bfees?\b/, /\bcost\b/, /\bkharcha\b/],
    exit: [/exit load/, /\bexit\b/, /redemption (charge|fee|load)/, /withdraw(al)? (charge|fee|penalty)/, /\bpenalty\b/],
    entry: [/entry load/],
    sip: [/\bsip\b/, /systematic investment/, /\bmonthly (investment|amount)\b/],
    lumpsum: [/lump ?sum/, /one[- ]time/, /minimum (investment|amount|purchase)/, /\bmin(imum)? invest/, /additional purchase/],
    lockin: [/lock[- ]?in/, /\blocked\b/, /how long .*(hold|stay)/],
    risk: [/risk-?o-?meter/, /\brisk ?meter\b/, /\brisk (level|rating|category|profile of the (fund|scheme))\b/, /\brisky\b/, /\brisk\b/],
    benchmark: [/benchmark/, /\bindex\b/, /\btri\b/],
    manager: [/fund manager/, /\bmanag(er|ed|es)\b/],
    aum: [/\baum\b/, /fund size/, /assets under management/, /corpus size/, /\bsize of\b/],
    docs: [/\bkim\b/, /\bsid\b/, /key information memorandum/, /scheme information document/, /offer document/],
    factsheet: [/fact ?sheet/],
    cg: [/capital[- ]?gains?/, /\bcg statement\b/, /tax (statement|report|proof)/, /\bstcg\b|\bltcg\b/],
    statement: [/statement/, /\bcas\b/, /\bsoa\b/],
    tax: [/\b80 ?c\b/, /tax (benefit|deduction|saving|exemption)/, /\bdeduction\b/],
    plan: [/direct (plan|vs|or|and)/, /regular (plan|vs|or|and)/, /direct.*regular|regular.*direct/],
    type: [/\bwhat (is|kind of|type of)\b/, /\bcategory\b/, /\bobjective\b/, /\babout\b/, /\btell me\b/, /\bdetails?\b/]
  };
  const SCHEME_TOPICS = new Set(["expense", "exit", "sip", "lumpsum", "lockin", "risk", "benchmark", "manager", "aum", "type", "docs", "tax"]);

  // ---------- 3. BM25 index ----------
  const STOP = new Set("the a an of for in is to and or what whats how do does i my me on with by at as be it this that from are can you your hdfc fund scheme mutual plan".split(" "));
  const tok = s => s.toLowerCase().replace(/[^a-z0-9₹%\s-]/g, " ").split(/[\s-]+/).filter(w => w && !STOP.has(w));
  const docs = CHUNKS.map(c => tok(c.text + " " + c.topic + " " + (c.scheme ? SCHEMES[c.scheme].name : "")));
  const N = docs.length, avgdl = docs.reduce((a, d) => a + d.length, 0) / N;
  const df = {}; docs.forEach(d => new Set(d).forEach(w => df[w] = (df[w] || 0) + 1));
  function bm25(qTokens, i) {
    const d = docs[i], k1 = 1.4, b = 0.75; let s = 0;
    for (const q of qTokens) {
      const f = d.filter(w => w === q).length; if (!f) continue;
      const idf = Math.log(1 + (N - df[q] + 0.5) / (df[q] + 0.5));
      s += idf * (f * (k1 + 1)) / (f + k1 * (1 - b + b * d.length / avgdl));
    }
    return s;
  }

  // ---------- helpers ----------
  const link = id => ({ title: SRC[id].title, url: SRC[id].url, publisher: SRC[id].publisher });
  const out = (kind, text, srcId, extra = {}) => ({ kind, text, source: srcId ? link(srcId) : null, updated: LAST_UPDATED, ...extra });
  const detectSchemes = q => Object.entries(SCHEMES).filter(([, s]) => s.aliases.some(a => q.includes(a))).map(([k]) => k);
  const detectTopics = q => Object.entries(TOPICS).filter(([, rs]) => rs.some(r => r.test(q))).map(([k]) => k);
  const sentences = t => (t.match(/[^.!?]+[.!?]+(\s|$)/g) || [t]).length;

  function answer(raw) {
    const query = (raw || "").trim();
    if (!query) return out("clarify", "Please type a question about one of the four HDFC schemes, e.g. “Exit load of HDFC Mid Cap Fund?”", null);

    // 1. PII
    const hit = PII.find(p => p.re.test(query));
    if (hit) return out("pii", "For your safety I can't accept personal details such as PAN, Aadhaar, account or folio numbers, OTPs, email or phone numbers, so your message was not stored or processed. Please ask again without them, for example “How do I download my capital-gains statement?”", "S14", { piiKind: hit.kind });

    const q = " " + query.toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ") + " ";

    // 2. Advice / opinion
    if (ADVICE.some(r => r.test(q)))
      return out("refuse", "I can only share facts from official documents, so I can't say whether to buy, sell, switch or pick a scheme. Whether a scheme suits you depends on your goals and risk profile; AMFI's investor-education page explains how to assess that, or you can consult a SEBI-registered investment adviser.", "S25");

    const schemes = detectSchemes(q);

    // 3. Performance / returns
    const isIndexTerm = /total returns? index|\btri\b|benchmark/.test(q) && !/\b(fund|scheme)'?s? returns?\b|\bcagr\b|\bperform/.test(q);
    if (!isIndexTerm && PERF.some(r => r.test(q))) {
      const sid = schemes.length === 1 ? SCHEMES[schemes[0]].direct : "S13";
      const where = schemes.length === 1 ? `the official ${SCHEMES[schemes[0]].name} page and HDFC MF's monthly factsheet` : "HDFC MF's official monthly factsheet";
      return out("refuse", `I don't calculate, quote or compare returns or NAVs. For official performance data, please refer to ${where}.`, sid);
    }

    // 4. Scope
    if (OTHER_AMC.test(q) && !schemes.length)
      return out("oos", "I only cover four HDFC Mutual Fund schemes: Large Cap, Flexi Cap, Mid Cap and ELSS Tax Saver. For other AMCs' schemes, please check that AMC's official scheme page or AMFI.", "S19");
    if (OTHER_HDFC.test(q))
      return out("oos", "That HDFC scheme is outside my corpus; I cover HDFC Large Cap, Flexi Cap, Mid Cap and ELSS Tax Saver Fund only. Its official details are in HDFC MF's monthly factsheet.", "S13");
    if (schemes.length > 1)
      return out("clarify", `I answer one scheme at a time and don't compare schemes. Which one do you mean: ${schemes.map(s => SCHEMES[s].name).join(" or ")}?`, null);

    let topics = detectTopics(q);
    if (topics.length > 1) topics = topics.filter(t => t !== "type");            // "what is the exit load" -> exit
    if (topics.includes("cg")) topics = ["cg"];                                    // capital-gains beats generic "statement"
    if (topics.includes("entry")) topics = ["entry"];
    if (topics.includes("lumpsum") && topics.includes("sip")) topics = topics.filter(t => t !== "lumpsum");
    const scheme = schemes[0] || null;

    // ELSS-on-SIP lock-in is a general rule (each instalment) -> general source
    if (topics.includes("lockin") && /\bsip|instal?ment/.test(q) && (!scheme || scheme === "elss"))
      return fromChunk(CHUNKS.find(c => !c.scheme && c.topic === "lockin"));
    // Riskometer definition question without a scheme
    if (topics.includes("risk") && !scheme && /\bwhat (is|are)|levels?|mean|explain|how often|updated?|monthly|change|decided|calculated/.test(q))
      return fromChunk(CHUNKS.find(c => !c.scheme && c.topic === (/levels?|monthly|how often|updated?|change/.test(q) ? "risk" : "riskdef")));

    // 5. Retrieval
    const qt = tok(q);
    let best = null, bestScore = 0;
    CHUNKS.forEach((c, i) => {
      if (scheme && c.scheme && c.scheme !== scheme) return;                       // never mix schemes
      let s = bm25(qt, i);
      if (topics.includes(c.topic) || (c.topic === "statement2" && topics.includes("statement"))) s += 6;
      if (scheme && c.scheme === scheme) s += 4;
      if (!scheme && !c.scheme) s += 1.5;                                          // no scheme named -> prefer concept chunks
      if (c.topic === "statement2" && /\bsms|ivr|phone|call|offline|branch\b/.test(q)) s += 4;
      if (s > bestScore) { bestScore = s; best = c; }
    });

    // Scheme-specific fact asked without a scheme -> ask which one (unless a concept chunk matched the topic)
    const asksConcept = /\bwhat (is|are|does)\b|\bmeaning\b|\bmean\b|\bdefin|\bexplain|\bhow (is|does|do)\b|\bdifference\b/.test(q);
    if (!scheme && topics.some(t => SCHEME_TOPICS.has(t)) && !(asksConcept && best && !best.scheme && topics.includes(best.topic)))
      return out("clarify", "Which scheme do you mean: HDFC Large Cap, Flexi Cap, Mid Cap or ELSS Tax Saver Fund? I'll share the exact figure from its official page.", null);

    // Scheme named, topic known, but no verified chunk for that pair -> honest gap + KIM link
    if (scheme && topics.length && best && !(topics.includes(best.topic) && best.scheme === scheme) && !(best.scheme === null && topics.includes(best.topic) && !SCHEME_TOPICS.has(best.topic)))
      return out("gap", `I don't have a verified figure for that in my sources for ${SCHEMES[scheme].name}. Please check its Key Information Memorandum (KIM) on HDFC MF's website.`, SCHEMES[scheme].kim);

    if (!best || bestScore < 4.5)
      return out("gap", "I couldn't find that in my official sources. I answer factual questions on expense ratio, exit load, minimum SIP, lock-in, riskometer, benchmark and statements for four HDFC schemes.", "S13");

    const r = fromChunk(best);
    // expense question naming the Regular plan -> cite the Regular plan page (same figures, exact page)
    if (best.topic === "expense" && best.scheme && /\bregular\b/.test(q) && !/\bdirect\b/.test(q)) r.source = link(SCHEMES[best.scheme].regular);
    return r;
  }

  function fromChunk(c) {
    const r = out("answer", c.text, c.src, { scheme: c.scheme ? SCHEMES[c.scheme].name : null, topic: c.topic });
    r.sentences = sentences(c.text);
    return r;
  }

  const api = { answer, SOURCES, SCHEMES, CHUNKS, LAST_UPDATED };
  if (typeof module !== "undefined") module.exports = api; else root.FAQ = api;
})(typeof window !== "undefined" ? window : globalThis);
