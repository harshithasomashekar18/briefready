# Testing & Quality Assurance Log — BriefReady

| Test ID | Scenario | Input / Action | Expected Behavior | Actual Result | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **TC-01** | Empty / Whitespace Input | Click "Run Zero-Assumption Audit" with empty textarea | Block API call and show clear validation alert | Displayed `"Please paste a client project request before running an audit."` | **PASS** |

| **TC-02** | Vague Request Sample | `"Hi! Need a modern website for my bakery business quickly. Should look clean and work well on phones..."` | Confirm explicit facts with quotes; flag `"modern"` and `"quickly"` as Unclear; list missing budget/pages/content | Confirmed bakery website & mobile support with exact quotes; flagged subjective terms and missing decisions | **PASS** |

| **TC-03** | Contradictory Request Sample | `"We need a 5-page company portfolio site launched by this Friday. Keep it super simple with just a home and contact page, and our budget is flexible around $500 max."` | Detect scope contradiction (`5-page` vs `home and contact page`) and budget contradiction (`flexible` vs `$500 max`) | Flagged both contradictions in Unclear tab with exact quotes; left unresolved fields as `"To be confirmed"` | **PASS** |

| **TC-04** | Detailed Request Sample | `"4-page marketing website, Next.js, Dec 20, $1,200 fixed, 2 rounds of revisions"` | Extract all 5 concrete facts into Confirmed Requirements with verbatim quotes; flag only genuinely missing items | All 5 facts confirmed with exact quotes; identified missing content ownership, hosting, and definition of done | **PASS** |
| **TC-05** | Inline Editing & Clipboard Export | Edit draft brief text and click "Copy Brief" / "Copy Questions" | Copy clean plain-text formatted brief/checklist reflecting user edits | Pasted into external text editor with exact `[Confirmed]` and `[To be confirmed]` checklist formatting | **PASS** |

| **TC-06** | Production Build & Vercel Live Deployment | Run `npm run build` locally and deploy to Vercel with `GEMINI_API_KEY` | Clean TypeScript & Next.js build; live `/api/analyze` endpoint responds in production | `npm run build` passed with 0 errors; live Vercel URL (`https://vercel.app`) audited requests cleanly | **PASS** |

| **TC-07** | Gibberish / Nonsensical Input | `"hjkll"` (random keystrokes on live Vercel production URL) | Refuse to hallucinate requirements (0 Confirmed); flag input as invalid/unclear | Returned `0` Confirmed items, flagged `"hjkll"` in Unclear as random keystrokes, and requested valid project details | **PASS** |
