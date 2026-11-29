# MF Facts Assistant: facts-only FAQ bot for HDFC Mutual Fund schemes

**NextLeap PM Fellowship, Milestone 4** · Kavya Gupta · Product: **Groww** · AMC: **HDFC Mutual Fund**

A small FAQ assistant that answers factual questions about mutual fund schemes: expense ratio, exit load, minimum SIP, ELSS lock-in, riskometer, benchmark and how to download statements. It uses only official public pages from HDFC AMC, SEBI and AMFI. Every answer has one source link and a "Last updated from sources" line, and the assistant gives no advice.

- **Working prototype:** https://claude.ai/artifact/EWHuX2GqrbL3r7S6xqRhPH
- **Offline copy:** open `index.html` in any browser. It is one self-contained file with no server and no API key.

---

## 1. Scope

| | |
|---|---|
| Product context | Groww users who compare schemes and ask repetitive MF questions. Support and content teams can reuse the answers. |
| AMC | HDFC Mutual Fund (HDFC Asset Management Company Ltd.) |
| Schemes (4) | **HDFC Large Cap Fund** (large cap, formerly HDFC Top 100) · **HDFC Flexi Cap Fund** (flexi cap) · **HDFC Mid Cap Fund** (mid cap) · **HDFC ELSS Tax Saver Fund** (ELSS, formerly HDFC TaxSaver) |
| Corpus | 25 official public pages (`sources.csv` / `sources.md`): 8 scheme pages (Direct and Regular), 4 KIMs, the factsheet index, 3 statement guides, 2 HDFC education/FAQ pages, a SEBI circular, a SEBI investor page, 4 AMFI / Mutual Funds Sahi Hai pages and 1 AMFI page. These are split into **58 retrievable passages**. |
| Questions answered | Expense ratio (TER, Direct and Regular), exit load, minimum SIP / lump sum, lock-in, riskometer, benchmark, fund manager, AUM, scheme type, KIM/SID, 80C benefit, Direct vs Regular, entry load, account statement, capital-gains statement, factsheet |
| Questions refused | Buy / sell / switch / "which is better" / "is it safe" / portfolio questions (Hinglish included). These get a polite facts-only reply and an AMFI education link. Returns, CAGR, NAV and performance questions get a link to the official scheme page or factsheet. |
| Sources excluded on purpose | Groww's app and help pages, aggregators (Value Research, Moneycontrol, etc.), blogs and screenshots of app back-ends, as the brief requires. |

## 2. How it works (small-corpus RAG)

```
User query
  │
  ├─ 1. PII guard ─────────── PAN / Aadhaar / phone / email / OTP / account or folio no. → blocked, not echoed, not stored
  ├─ 2. Advice classifier ─── "should I", "best", "better", "safe", "lena chahiye"… → refusal + AMFI education link
  ├─ 3. Performance guard ─── returns / CAGR / NAV / outperform → no numbers, link to the official scheme page or factsheet
  ├─ 4. Scope check ───────── other AMCs, other HDFC schemes, two schemes at once → scoped reply or one clarifying question
  ├─ 5. Entity + intent ───── scheme (with aliases such as "Top 100", "TaxSaver") + topic (expense, exit, sip, lock-in, risk…)
  ├─ 6. Retrieval ─────────── BM25 over 58 passages, + boost for matching topic, + boost for matching scheme,
  │                           and a hard filter so a scheme question never retrieves another scheme's passage
  └─ 7. Answer ────────────── extractive passage (≤3 sentences) + ONE source link + "Last updated from sources: 28 Nov 2026"
                              If no verified passage fits → "not in my sources", with a link to that scheme's KIM (no guessing)
```

**Why extractive rather than free-text LLM generation:** in a regulated, facts-only setting, the riskiest failure is a hallucinated number such as a wrong TER. Each passage is written from exactly one official page, so every figure maps one-to-one to its citation and cannot drift. The same pipeline can call an LLM at step 7 if needed. The prompt below keeps it grounded:

> *System:* You are a facts-only mutual fund FAQ assistant. Answer ONLY from the CONTEXT passage. Use at most 3 sentences. Do not give advice, opinions, rankings or return figures. If the CONTEXT does not contain the answer, reply exactly: "I don't have that in my official sources." End with: Source: {url}. Last updated from sources: {date}.

## 3. Setup

**Use the hosted prototype:** open the link above. No setup is needed.

**Run locally:**
1. Download `index.html` and double-click it to open it in Chrome, Edge, Safari or Firefox. It works offline.
2. To edit the facts, change the passages in `corpus.js`. Each passage has `scheme`, `topic`, `src` and `text`. The answer logic is in `engine.js`.
3. To run the regression tests (needs Node.js 18+): `node test.js`. This checks 35 queries for the expected answer type, the correct source and the ≤3-sentence limit. Current result: **35/35 passed**.

**Files**

| File | What it is |
|---|---|
| `index.html` | The working prototype (UI + corpus + engine in one file) |
| `corpus.js` | 25 sources and 58 passages, each tied to one source ID |
| `engine.js` | PII guard, refusal rules, scheme/topic detection, BM25 retrieval, answer formatting |
| `test.js` | 35 regression queries |
| `sources.csv` / `sources.md` | The 25 URLs with publisher, type and what each is used for |
| `sample_qa.md` | 10 queries with the assistant's actual answers and links |
| `disclaimer.md` | Disclaimer snippet used in the UI |

## 4. Guardrails mapped to the brief

| Brief constraint | How the prototype meets it |
|---|---|
| Public sources only (AMC/SEBI/AMFI) | All 25 URLs are hdfcfund.com, sebi.gov.in, amfiindia.com or mutualfundssahihai.com (AMFI's investor-education site) |
| One citation in every answer | Every reply, including refusals and PII blocks, shows exactly one source link. The only exception is clarifying questions, which ask the user to name a scheme. |
| Refuse opinion / portfolio questions | 25+ advice patterns in English and Hinglish lead to a polite refusal plus an AMFI risk-profile education link |
| No PII | Regex guard runs first. The message is hidden in the chat log, nothing is sent anywhere, there is no localStorage, and the chat is gone when the tab closes. |
| No performance claims | Returns, CAGR and NAV questions get "I don't calculate, quote or compare returns" plus the official scheme page or factsheet link |
| ≤3 sentences + last-updated line | Passages are written to ≤3 sentences (enforced in `test.js`), and every reply ends with "Last updated from sources: 28 Nov 2026" |
| Tiny UI | A welcome line, 3 example questions and the note "Facts-only. No investment advice." |

## 5. Known limits

1. **Point-in-time data.** TER, AUM and riskometer change over time: TER can change whenever the AMC revises it, and the riskometer is reviewed monthly. Figures are as shown on the official pages on **28 Nov 2026**, and every answer says so. A production version would re-crawl the scheme pages daily and update the last-updated date for each passage.
2. **TER as-of date.** HDFC's scheme pages show the TER without an as-of date, so the answer refers to the page and asks users to check it for the latest figure.
3. **Rule-based understanding.** Scheme and topic detection uses keywords and aliases. Unusual phrasing or typos (for example "flexy cap") may lead to a clarifying question instead of an answer, and Hindi is supported only for common advice phrases.
4. **Narrow corpus.** Only 4 schemes are covered. Questions about other HDFC schemes or other AMCs are politely scoped out, and facts not in the verified passages (for example the minimum lump sum for Large Cap or Flexi Cap) get a link to the scheme's KIM instead of an answer.
5. **One scheme per question.** By design it won't compare two schemes side by side, even on facts, to avoid implied ranking.
6. **Regular-plan TER citation.** Expense answers quote both Direct and Regular TER and cite the Direct page by default, or the Regular page if the user asks about the Regular plan. The Regular figure comes from the Regular page, which is listed in the sources.
7. **No account-specific help.** The assistant explains how to get statements but cannot fetch them. That needs login and PII, which is out of scope.
8. **Not legal or tax advice.** 80C and capital-gains answers describe what official pages say and do not interpret tax rules for an individual.

## 6. Disclaimer

> Facts-only. No investment advice. Answers are taken from official public pages of HDFC Asset Management Company, SEBI and AMFI and may change; always verify on the linked source. This assistant does not recommend, rank or compare schemes and does not provide return or performance figures. Mutual fund investments are subject to market risks; read all scheme-related documents carefully. Student prototype for the NextLeap Product Management Fellowship; not affiliated with Groww or HDFC AMC.
