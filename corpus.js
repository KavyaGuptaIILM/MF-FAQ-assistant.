// Corpus for the HDFC Mutual Fund facts-only FAQ assistant (Groww project, NextLeap Milestone 4).
// Every chunk is written from one official public page (HDFC AMC / SEBI / AMFI) and points to it.
// Accessed: 28 Nov 2026.
const LAST_UPDATED = "28 Nov 2026";

const SOURCES = [
  { id: "S01", publisher: "HDFC AMC", type: "Scheme page", title: "HDFC Large Cap Fund – Direct Plan", url: "https://www.hdfcfund.com/explore/mutual-funds/hdfc-large-cap-fund/direct" },
  { id: "S02", publisher: "HDFC AMC", type: "Scheme page", title: "HDFC Large Cap Fund – Regular Plan", url: "https://www.hdfcfund.com/explore/mutual-funds/hdfc-large-cap-fund/regular" },
  { id: "S03", publisher: "HDFC AMC", type: "Scheme page", title: "HDFC Flexi Cap Fund – Direct Plan", url: "https://www.hdfcfund.com/explore/mutual-funds/hdfc-flexi-cap-fund/direct" },
  { id: "S04", publisher: "HDFC AMC", type: "Scheme page", title: "HDFC Flexi Cap Fund – Regular Plan", url: "https://www.hdfcfund.com/explore/mutual-funds/hdfc-flexi-cap-fund/regular" },
  { id: "S05", publisher: "HDFC AMC", type: "Scheme page", title: "HDFC Mid Cap Fund – Direct Plan", url: "https://www.hdfcfund.com/explore/mutual-funds/hdfc-mid-cap-fund/direct" },
  { id: "S06", publisher: "HDFC AMC", type: "Scheme page", title: "HDFC Mid Cap Fund – Regular Plan", url: "https://www.hdfcfund.com/explore/mutual-funds/hdfc-mid-cap-fund/regular" },
  { id: "S07", publisher: "HDFC AMC", type: "Scheme page", title: "HDFC ELSS Tax Saver Fund – Direct Plan", url: "https://www.hdfcfund.com/explore/mutual-funds/hdfc-elss-tax-saver/direct" },
  { id: "S08", publisher: "HDFC AMC", type: "Scheme page", title: "HDFC ELSS Tax Saver Fund – Regular Plan", url: "https://www.hdfcfund.com/explore/mutual-funds/hdfc-elss-tax-saver-fund/regular" },
  { id: "S09", publisher: "HDFC AMC", type: "KIM", title: "KIM – HDFC Large Cap Fund (21 Nov 2025)", url: "https://files.hdfcfund.com/s3fs-public/KIM/2025-11/KIM%20-%20HDFC%20Large%20Cap%20Fund%20dated%20November%2021%2C%202025_0.pdf" },
  { id: "S10", publisher: "HDFC AMC", type: "KIM", title: "KIM – HDFC Flexi Cap Fund (25 Nov 2026)", url: "https://files.hdfcfund.com/s3fs-public/KIM/2026-11/KIM_HDFC%20Flexi%20Cap%20Fund%20dated%20November%2025%2C%202026_0.pdf" },
  { id: "S11", publisher: "HDFC AMC", type: "KIM", title: "KIM – HDFC Mid Cap Fund (25 Nov 2026)", url: "https://files.hdfcfund.com/s3fs-public/KIM/2026-11/KIM_HDFC%20Mid%20Cap%20Fund%20dated%20November%2025%2C%202026.pdf" },
  { id: "S12", publisher: "HDFC AMC", type: "KIM", title: "KIM – HDFC ELSS Tax Saver Fund (25 Nov 2026)", url: "https://files.hdfcfund.com/s3fs-public/KIM/2026-11/KIM_HDFC%20ELSS%20-%20Tax%20Saver%20Fund%20dated%20November%2025%2C%202026.pdf" },
  { id: "S13", publisher: "HDFC AMC", type: "Factsheet index", title: "HDFC MF – Monthly factsheets", url: "https://www.hdfcfund.com/mutual-funds/factsheets" },
  { id: "S14", publisher: "HDFC AMC", type: "Statement guide", title: "HDFC MF – Download Account Statement", url: "https://www.hdfcfund.com/account-statement" },
  { id: "S15", publisher: "HDFC AMC", type: "Statement guide", title: "HDFC MF – Request Statement (online, SMS, IVR)", url: "https://www.hdfcfund.com/information/request-statement" },
  { id: "S16", publisher: "HDFC AMC", type: "Statement guide", title: "HDFC MF – How to get a capital gain statement", url: "https://www.hdfcfund.com/learners-corner/beginner/how-get-capital-gain-statement-mutual-fund-schemes-india" },
  { id: "S17", publisher: "HDFC AMC", type: "FAQ", title: "HDFC MF – Direct Plan FAQs", url: "https://www.hdfcfund.com/services/faqs/introduction-direct-plan" },
  { id: "S18", publisher: "HDFC AMC", type: "Education", title: "HDFC MF – Key terms & concepts", url: "https://hdfcfund.com/learners-corner/beginner/key-terms-concepts" },
  { id: "S19", publisher: "AMFI", type: "Education", title: "AMFI – Expense Ratio (TER)", url: "https://www.amfiindia.com/investor/knowledge-center-info?zoneName=expenseRatio" },
  { id: "S20", publisher: "SEBI", type: "Circular", title: "SEBI circular – Product labelling, Risk-o-meter (5 Oct 2020)", url: "https://www.sebi.gov.in/sebi_data/attachdocs/oct-2020/1602580413614.pdf" },
  { id: "S21", publisher: "AMFI (Mutual Funds Sahi Hai)", type: "Education", title: "What is a Riskometer and its levels", url: "https://www.mutualfundssahihai.com/en/what-riskometer-and-what-are-different-levels" },
  { id: "S22", publisher: "AMFI (Mutual Funds Sahi Hai)", type: "Education", title: "Who should invest in ELSS (lock-in per SIP)", url: "https://www.mutualfundssahihai.com/en/who-should-invest-in-tax-saving-mutual-funds" },
  { id: "S23", publisher: "SEBI", type: "Education", title: "SEBI Investor – A Guide to ELSS", url: "https://investor.sebi.gov.in/elss.html" },
  { id: "S24", publisher: "AMFI (Mutual Funds Sahi Hai)", type: "Education", title: "What is the Total Return Index (TRI)", url: "https://www.mutualfundssahihai.com/en/what-total-return-index-tri-mutual-fund" },
  { id: "S25", publisher: "AMFI (Mutual Funds Sahi Hai)", type: "Education", title: "How will I evaluate my risk profile?", url: "https://www.mutualfundssahihai.com/en/how-will-i-evaluate-my-risk-profile" }
];

const SCHEMES = {
  large: { name: "HDFC Large Cap Fund", aliases: ["large cap", "largecap", "large-cap", "top 100", "top100"], direct: "S01", regular: "S02", kim: "S09" },
  flexi: { name: "HDFC Flexi Cap Fund", aliases: ["flexi cap", "flexicap", "flexi-cap", "flexi"], direct: "S03", regular: "S04", kim: "S10" },
  mid:   { name: "HDFC Mid Cap Fund", aliases: ["mid cap", "midcap", "mid-cap", "mid cap opportunities"], direct: "S05", regular: "S06", kim: "S11" },
  elss:  { name: "HDFC ELSS Tax Saver Fund", aliases: ["elss", "tax saver", "taxsaver", "tax saving", "tax-saver", "80c fund"], direct: "S07", regular: "S08", kim: "S12" }
};

// topic: expense | exit | sip | lumpsum | lockin | risk | benchmark | manager | docs | aum | type | statement | cg | plan | entry | factsheet | tax
const CHUNKS = [
  // ---------- HDFC Large Cap Fund ----------
  { scheme: "large", topic: "expense", src: "S01", text: "The total expense ratio (TER) of HDFC Large Cap Fund is 1.02% for the Direct Plan and 1.58% for the Regular Plan, as shown on HDFC MF's scheme pages. TER includes additional expenses and GST on management fees, and AMCs can revise it, so check the scheme page for the latest figure." },
  { scheme: "large", topic: "exit", src: "S01", text: "HDFC Large Cap Fund charges an exit load of 1.00% if units are redeemed or switched out within 1 year from the date of allotment. No exit load is payable after 1 year, and none is levied on bonus units or units allotted on IDCW reinvestment." },
  { scheme: "large", topic: "sip", src: "S01", text: "The minimum SIP amount for HDFC Large Cap Fund is ₹100, as listed on HDFC MF's scheme page." },
  { scheme: "large", topic: "lockin", src: "S01", text: "HDFC Large Cap Fund has no lock-in period (the scheme page lists lock-in as NA). Redemptions within 1 year of allotment attract a 1.00% exit load." },
  { scheme: "large", topic: "risk", src: "S01", text: "HDFC Large Cap Fund is rated 'Very High' on the SEBI riskometer, as shown on HDFC MF's scheme page. The riskometer is reviewed monthly, so the latest level is published with the monthly portfolio disclosure." },
  { scheme: "large", topic: "benchmark", src: "S01", text: "The benchmark of HDFC Large Cap Fund is the NIFTY 100 Total Returns Index (TRI). The scheme keeps at least 80% exposure to large-cap stocks, i.e. the 100 largest companies by full market capitalisation as defined by SEBI." },
  { scheme: "large", topic: "manager", src: "S01", text: "HDFC Large Cap Fund is managed by Mr. Rahul Baijal, with Mr. Dhruv Muchhal as the dedicated fund manager for overseas investments." },
  { scheme: "large", topic: "type", src: "S01", text: "HDFC Large Cap Fund (renamed from HDFC Top 100 Fund on 1 Jan 2025) is an open-ended equity scheme predominantly investing in large-cap stocks. It aims at long-term capital appreciation with a minimum 80% exposure to large-cap stocks." },
  { scheme: "large", topic: "aum", src: "S01", text: "HDFC Large Cap Fund's AUM is ₹37,293.95 crore as of 30 Sep 2026, per HDFC MF's scheme page." },
  { scheme: "large", topic: "docs", src: "S09", text: "The Key Information Memorandum (KIM) for HDFC Large Cap Fund is dated 21 Nov 2025 and is published on HDFC MF's website along with the SID. The KIM summarises the objective, riskometer, loads and minimum investment." },

  // ---------- HDFC Flexi Cap Fund ----------
  { scheme: "flexi", topic: "expense", src: "S03", text: "The total expense ratio (TER) of HDFC Flexi Cap Fund is 0.74% for the Direct Plan and 1.34% for the Regular Plan, as shown on HDFC MF's scheme pages. TER includes additional expenses and GST on management fees, and AMCs can revise it, so check the scheme page for the latest figure." },
  { scheme: "flexi", topic: "exit", src: "S03", text: "HDFC Flexi Cap Fund charges an exit load of 1.00% if units are redeemed or switched out within 1 year from the date of allotment. No exit load is payable if units are redeemed after 1 year." },
  { scheme: "flexi", topic: "sip", src: "S03", text: "The minimum SIP amount for HDFC Flexi Cap Fund is ₹100, as listed on HDFC MF's scheme page." },
  { scheme: "flexi", topic: "lockin", src: "S03", text: "HDFC Flexi Cap Fund has no lock-in period (the scheme page lists lock-in as NA). Redemptions within 1 year of allotment attract a 1.00% exit load." },
  { scheme: "flexi", topic: "risk", src: "S03", text: "HDFC Flexi Cap Fund is rated 'Very High' on the SEBI riskometer, as shown on HDFC MF's scheme page. The riskometer is reviewed monthly, so the latest level is published with the monthly portfolio disclosure." },
  { scheme: "flexi", topic: "benchmark", src: "S03", text: "The benchmark of HDFC Flexi Cap Fund is the NIFTY 500 Total Returns Index (TRI)." },
  { scheme: "flexi", topic: "manager", src: "S03", text: "HDFC Flexi Cap Fund is managed by Mr. Amit B Ganatra (Senior Fund Manager, Equities), with Mr. Dhruv Muchhal for overseas investments." },
  { scheme: "flexi", topic: "type", src: "S03", text: "HDFC Flexi Cap Fund is an open-ended dynamic equity scheme investing across large-cap, mid-cap and small-cap stocks. It is offered in Direct and Regular plans, each with Growth and IDCW options." },
  { scheme: "flexi", topic: "aum", src: "S03", text: "HDFC Flexi Cap Fund's AUM is ₹1,10,441.27 crore as of 31 Oct 2026, per HDFC MF's scheme page." },
  { scheme: "flexi", topic: "docs", src: "S10", text: "The Key Information Memorandum (KIM) for HDFC Flexi Cap Fund is dated 25 Nov 2026 and is published on HDFC MF's website along with the SID. The KIM summarises the objective, riskometer, loads and minimum investment." },

  // ---------- HDFC Mid Cap Fund ----------
  { scheme: "mid", topic: "expense", src: "S05", text: "The total expense ratio (TER) of HDFC Mid Cap Fund is 0.73% for the Direct Plan and 1.30% for the Regular Plan, as shown on HDFC MF's scheme pages. TER includes additional expenses and GST on management fees, and AMCs can revise it, so check the scheme page for the latest figure." },
  { scheme: "mid", topic: "exit", src: "S05", text: "HDFC Mid Cap Fund charges an exit load of 1.00% if units are redeemed or switched out within 1 year from the date of allotment. No exit load is payable after 1 year, and none is levied on bonus units or units allotted on dividend reinvestment." },
  { scheme: "mid", topic: "sip", src: "S05", text: "The minimum SIP amount for HDFC Mid Cap Fund is ₹100. The minimum lump-sum investment is also ₹100 for both the initial and additional purchase." },
  { scheme: "mid", topic: "lumpsum", src: "S05", text: "The minimum lump-sum investment in HDFC Mid Cap Fund is ₹100 for the initial purchase and ₹100 for additional purchases." },
  { scheme: "mid", topic: "lockin", src: "S05", text: "HDFC Mid Cap Fund has no lock-in period (the scheme page lists lock-in as NA). Redemptions within 1 year of allotment attract a 1.00% exit load." },
  { scheme: "mid", topic: "risk", src: "S05", text: "HDFC Mid Cap Fund is rated 'Very High' on the SEBI riskometer, as shown on HDFC MF's scheme page. The riskometer is reviewed monthly, so the latest level is published with the monthly portfolio disclosure." },
  { scheme: "mid", topic: "benchmark", src: "S05", text: "The benchmark of HDFC Mid Cap Fund is the NIFTY Midcap 150 Total Returns Index (TRI). The scheme keeps at least 65% exposure to mid-cap stocks." },
  { scheme: "mid", topic: "manager", src: "S05", text: "HDFC Mid Cap Fund is managed by Mr. Chirag Setalvad (Head of Equities), with Mr. Dhruv Muchhal for overseas investments." },
  { scheme: "mid", topic: "type", src: "S05", text: "HDFC Mid Cap Fund is an open-ended equity scheme predominantly investing in mid-cap stocks, with at least 65% exposure to mid caps. It is offered in Direct and Regular plans with Growth and IDCW options." },
  { scheme: "mid", topic: "aum", src: "S05", text: "HDFC Mid Cap Fund's AUM is ₹1,00,687.07 crore as of 31 Oct 2026, per HDFC MF's scheme page." },
  { scheme: "mid", topic: "docs", src: "S11", text: "The Key Information Memorandum (KIM) for HDFC Mid Cap Fund is dated 25 Nov 2026 and is published on HDFC MF's website along with the SID. The KIM summarises the objective, riskometer, loads and minimum investment." },

  // ---------- HDFC ELSS Tax Saver Fund ----------
  { scheme: "elss", topic: "expense", src: "S07", text: "The total expense ratio (TER) of HDFC ELSS Tax Saver Fund is 1.18% for the Direct Plan and 1.75% for the Regular Plan, as shown on HDFC MF's scheme pages. TER includes additional expenses and GST on management fees, and AMCs can revise it, so check the scheme page for the latest figure." },
  { scheme: "elss", topic: "exit", src: "S07", text: "HDFC ELSS Tax Saver Fund has no exit load (listed as NIL on the scheme page). Units cannot be redeemed until the statutory 3-year lock-in from allotment is complete." },
  { scheme: "elss", topic: "sip", src: "S07", text: "The minimum SIP amount for HDFC ELSS Tax Saver Fund is ₹500. The minimum lump-sum and additional purchase amount is also ₹500." },
  { scheme: "elss", topic: "lumpsum", src: "S07", text: "The minimum lump-sum investment in HDFC ELSS Tax Saver Fund is ₹500, and the minimum additional purchase is also ₹500." },
  { scheme: "elss", topic: "lockin", src: "S07", text: "HDFC ELSS Tax Saver Fund has a statutory lock-in of 3 years from the date of allotment, as stated on HDFC MF's scheme page. Units can be redeemed or switched out only after the lock-in ends." },
  { scheme: "elss", topic: "tax", src: "S07", text: "Investments in HDFC ELSS Tax Saver Fund are eligible for a deduction from gross total income of up to ₹1.5 lakh under Section 80C of the Income Tax Act, 1961, for individuals and HUFs. The investment carries a 3-year statutory lock-in." },
  { scheme: "elss", topic: "risk", src: "S07", text: "HDFC ELSS Tax Saver Fund is rated 'Very High' on the SEBI riskometer, as shown on HDFC MF's scheme page. The riskometer is reviewed monthly, so the latest level is published with the monthly portfolio disclosure." },
  { scheme: "elss", topic: "benchmark", src: "S07", text: "The benchmark of HDFC ELSS Tax Saver Fund is the NIFTY 500 Total Returns Index (TRI)." },
  { scheme: "elss", topic: "manager", src: "S07", text: "HDFC ELSS Tax Saver Fund is managed by Mr. Amar Kalkundrikar (Fund Manager – Equities), with Mr. Dhruv Muchhal for overseas investments." },
  { scheme: "elss", topic: "type", src: "S07", text: "HDFC ELSS Tax Saver Fund (formerly HDFC TaxSaver) is an open-ended Equity Linked Savings Scheme with a statutory lock-in of 3 years and tax benefit. It invests 80–100% in equity and equity-related instruments." },
  { scheme: "elss", topic: "aum", src: "S07", text: "HDFC ELSS Tax Saver Fund's AUM is ₹15,108.43 crore as of 31 Oct 2026, per HDFC MF's scheme page." },
  { scheme: "elss", topic: "docs", src: "S12", text: "The Key Information Memorandum (KIM) for HDFC ELSS Tax Saver Fund is dated 25 Nov 2026 and is published on HDFC MF's website along with the SID. The KIM summarises the objective, riskometer, loads, lock-in and minimum investment." },

  // ---------- General / concept chunks ----------
  { scheme: null, topic: "expense", src: "S19", text: "The Total Expense Ratio (TER) is the total cost of running a scheme (management fees, admin, registrar, custodian, audit, marketing) expressed as a percentage of its average daily net assets. NAV is published after deducting these expenses, and AMCs must disclose every scheme's TER daily on their website and AMFI's." },
  { scheme: null, topic: "plan", src: "S17", text: "A Direct Plan is for investments made without a distributor, so it has a lower expense ratio than the Regular Plan of the same scheme because no distributor commission is paid. HDFC MF launched Direct Plans on 1 Jan 2013 following a SEBI circular dated 13 Sep 2012." },
  { scheme: null, topic: "sip", src: "S18", text: "A Systematic Investment Plan (SIP) lets you invest in a mutual fund through smaller periodic instalments instead of one lump sum. Each scheme sets its own minimum SIP amount, listed on its official scheme page." },
  { scheme: null, topic: "exit", src: "S18", text: "An exit load is a charge deducted from the NAV when you redeem units before a specified period, and is generally levied to discourage early withdrawals. The repurchase price you receive is the NAV minus the exit load, if applicable." },
  { scheme: null, topic: "entry", src: "S01", text: "Mutual funds in India currently do not levy entry loads, as noted on HDFC MF's scheme pages. Exit loads, where applicable, are listed per scheme." },
  { scheme: null, topic: "risk", src: "S20", text: "Under SEBI's Risk-o-meter circular (5 Oct 2020), every scheme is labelled at one of six levels: Low, Low to Moderate, Moderate, Moderately High, High or Very High. The level is evaluated monthly and disclosed within 10 days of month-end on the AMC and AMFI websites." },
  { scheme: null, topic: "riskdef", src: "S21", text: "The riskometer is a standardised risk scale introduced by SEBI that every mutual fund scheme document must display upfront. It has six levels, from Low to Very High, based on the risk of the scheme's underlying holdings." },
  { scheme: null, topic: "lockin", src: "S22", text: "ELSS funds have a 3-year lock-in, and it applies separately to each SIP instalment. To withdraw the full amount invested over 12 months, you wait until the last instalment completes 3 years." },
  { scheme: null, topic: "tax", src: "S23", text: "An ELSS is a diversified equity fund that invests at least 80% in equity and has a 3-year lock-in, the shortest among Section 80C options. Investments up to ₹1.5 lakh per financial year qualify for deduction under Section 80C." },
  { scheme: null, topic: "benchmark", src: "S24", text: "A benchmark is the market index a scheme's performance is compared against. SEBI requires mutual funds to use the Total Return Index (TRI) variant, which includes dividends as well as price changes." },
  { scheme: null, topic: "statement", src: "S14", text: "To download an HDFC MF account statement, go to hdfcfund.com/account-statement, choose PAN-based (all folios) or folio-based, verify with OTP, pick the period and tap 'Send Email'. The statement is emailed to your registered email ID and there is no charge." },
  { scheme: null, topic: "statement2", src: "S15", text: "You can also request an HDFC MF account statement by SMS to 56767 (format: CAMS H SOA <folio> <password>), through IVR on 1800-3010-6767, or at any Investor Service Centre. Dividend, exit-load and capital-gains statements are available via investor-web.hdfcfund.com." },
  { scheme: null, topic: "cg", src: "S16", text: "To get a capital-gains statement, request a consolidated capital-gains report on the RTA's website (CAMS or KFintech) using your registered PAN and email, choosing the financial year and email delivery. You can also generate it on the AMC's website, or request a CAS in the 'capital gains' format; the emailed PDF is password-protected." },
  { scheme: null, topic: "factsheet", src: "S13", text: "HDFC MF publishes a monthly factsheet for all its schemes, with portfolio, riskometer, TER and official performance data. You can download it from the Factsheets section of hdfcfund.com." },
  { scheme: null, topic: "docs", src: "S13", text: "Each HDFC MF scheme page links its Scheme Information Document (SID), Key Information Memorandum (KIM), leaflet and fund facts. The KIM is a short summary of objective, risks, loads and minimum investment, while the SID is the full offer document." }
];

if (typeof module !== "undefined") module.exports = { LAST_UPDATED, SOURCES, SCHEMES, CHUNKS };
if (typeof window !== "undefined") Object.assign(window, { LAST_UPDATED, SOURCES, SCHEMES, CHUNKS });
