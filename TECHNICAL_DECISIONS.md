# Technical Decisions Log — BriefReady

## TD-01: Zero-Retention Client-Side Session Architecture
- **Decision:** Avoided external databases or authentication; kept sessions ephemeral in React state and processed requests statelessly through `/api/analyze`.
- **Why:** Freelancers paste sensitive client messages, budgets, and NDA-covered project details. Zero server-side storage eliminates privacy risks and simplifies onboarding to zero clicks.

## TD-02: Strict JSON `responseSchema` + Deterministic Quote Verification
- **Decision:** Used `@google/genai` with `responseMimeType: "application/json"` and a strict `Schema` definition, followed by a server-side substring check (`normalizedSource.includes(item.exactQuote.trim().toLowerCase())`).
- **Why:** Prevents LLM hallucinations and enforces our core **No Evidence = No Confirmation** product rule deterministically.

## TD-03: Migration from `gemini-2.5-flash` to `gemini-3.5-flash-lite`
- **Decision:** Updated the model identifier in `app/api/analyze/route.ts` to `gemini-3.5-flash-lite` after live API testing returned a deprecation notice for `gemini-2.5-flash` on new keys.
- **Why:** Ensures reliable, low-latency structured JSON generation with current Google AI Studio API endpoints.

## TD-04: Modular Tab Component Architecture
- **Decision:** Decomposed the results workspace into focused components (`AuditWorkspace.tsx`, `ScopeAuditTab.tsx`, `EditableBriefTab.tsx`, `ClientQuestionsTab.tsx`) backed by shared TypeScript interfaces in `types/brief.ts`.
- **Why:** Keeps state updates predictable for inline brief/question editing and simplifies maintenance.

## TD-05: Custom Tailwind CSS Components Over Boilerplate UI Generators
- **Decision:** Built accessible, responsive cards, status badges, and copy controls directly with Tailwind CSS utility classes and `lucide-react` icons.
- **Why:** Minimizes bundle size and configuration overhead while preserving clean visual hierarchy across desktop and mobile viewports.
