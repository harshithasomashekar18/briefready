# Learning Log — BriefReady

## Key Technical & Product Insights

1. **Enforcing Grounded AI Outputs ("No Evidence = No Confirmation"):**
   - Prompt instructions alone are not enough to stop an LLM from guessing missing project scope. Pairing Gemini's structured `responseSchema` with a deterministic server-side substring check (`normalizedSource.includes(exactQuote)`) guaranteed that every Confirmed requirement is strictly traceable to the client's exact words.

2. **Adapting to Live API Model Lifecycles:**
   - During backend integration, calling `gemini-2.5-flash` returned a `404 NOT_FOUND` deprecation message recommending `gemini-3.5-flash-lite`. Reading the structured API error payload immediately pinpointed the fix and reinforced the value of testing against live endpoints early.

3. **Modular React Component Design:**
   - Splitting a large single-page component into focused tab components (`ScopeAuditTab`, `EditableBriefTab`, `ClientQuestionsTab`) made JSX structure easier to debug, improved readability, and isolated inline state updates cleanly.

4. **Environment Security & Production Parity:**
   - Learned how Next.js separates `.env.local` server secrets from browser bundles, why restarting `npm run dev` is required after adding environment variables, and how to mirror `GEMINI_API_KEY` safely inside Vercel's project environment settings.
