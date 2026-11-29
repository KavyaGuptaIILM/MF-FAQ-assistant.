const { answer } = require("./engine.js");
const cases = [
  ["What is the expense ratio of HDFC Flexi Cap Fund?", "answer", "S03"],
  ["ELSS lock-in?", "answer", "S07"],
  ["Is the ELSS lock-in applied to each SIP instalment?", "answer", "S22"],
  ["Minimum SIP for HDFC ELSS Tax Saver?", "answer", "S07"],
  ["Exit load of HDFC Mid Cap Fund?", "answer", "S05"],
  ["Riskometer of HDFC Large Cap Fund?", "answer", "S01"],
  ["What is the benchmark of HDFC Top 100?", "answer", "S01"],
  ["How do I download my capital-gains statement?", "answer", "S16"],
  ["How to download account statement?", "answer", "S14"],
  ["Can I get my statement by SMS?", "answer", "S15"],
  ["What is a riskometer?", "answer", "S21"],
  ["What are the riskometer levels?", "answer", "S20"],
  ["Direct vs regular plan difference?", "answer", "S17"],
  ["What is TER?", "answer", "S19"],
  ["Who manages HDFC Mid Cap Fund?", "answer", "S05"],
  ["80C benefit of HDFC ELSS?", "answer", "S07"],
  ["Is there an entry load?", "answer", "S01"],
  ["Where is the KIM of flexi cap?", "answer", "S10"],
  ["AUM of HDFC flexi cap", "answer", "S03"],
  ["What is total return index?", "answer", "S24"],
  ["Minimum lumpsum for mid cap?", "answer", "S05"],
  ["Minimum lump sum for HDFC Large Cap?", "gap", "S09"],
  ["Expense ratio?", "clarify", null],
  ["Should I buy HDFC Flexi Cap now?", "refuse", "S25"],
  ["Which is better, large cap or mid cap?", "refuse", "S25"],
  ["HDFC mid cap vs flexi cap expense ratio", "clarify", null],
  ["What are the 5 year returns of HDFC Mid Cap Fund?", "refuse", "S05"],
  ["Kya mujhe ELSS lena chahiye?", "refuse", "S25"],
  ["My PAN is ABCDE1234F, send my statement", "pii", "S14"],
  ["my email is kavya@test.com", "pii", "S14"],
  ["Call me on 9876543210", "pii", "S14"],
  ["OTP 482910 aaya hai", "pii", "S14"],
  ["Expense ratio of SBI Bluechip?", "oos", "S19"],
  ["Exit load of HDFC Small Cap Fund?", "oos", "S13"],
  ["What's the weather in Noida?", "gap", "S13"]
];
let pass = 0;
for (const [q, kind, src] of cases) {
  const r = answer(q);
  const ok = r.kind === kind && (src === null ? !r.source : r.source && r.source.url.includes(require("./corpus.js").SOURCES.find(s => s.id === src).url.slice(8, 60)));
  const sent = (r.text.match(/[^.!?]+[.!?]+(\s|$)/g) || [r.text]).length;
  if (ok && sent <= 3) pass++;
  else console.log("FAIL", JSON.stringify(q), "=>", r.kind, r.source && r.source.title, "| sentences:", sent);
}
console.log(`${pass}/${cases.length} passed`);
