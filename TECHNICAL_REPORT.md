# Technical Report: Improving Cynbit's Website

## 1. Executive Summary & Problem Statement
Cynbit Technologies (`cynbit.in`) offers high-value engineering services (AI Automation & Autonomous Agents, Full-Stack Software Development, Cloud & DevOps, Growth Infrastructure) alongside proprietary products (**Revio**, **TenantEase**, **Cynbit Studio**).

**User & Developer Perspective Analysis:**
- **User Perspective (Conversion Gap):** Prospective clients visiting static service pages often struggle to map their business problem to the right Cynbit service or proprietary product, and have no visibility into expected timelines, tech stack, or ROI before filling out a generic "Contact Us" form.
- **Developer Perspective (Lead Qualification & Architecture):** Without structured pre-qualification, engineering teams receive vague inquiries, increasing discovery overhead.

**Proposed Improvement:**
An **Interactive AI Project Scope & ROI Estimator** embedded directly on the landing experience. Visitors select their primary objective, organization scale, and delivery speed to receive a real-time, structured **Architecture Blueprint** (recommended Cynbit product accelerator, tech stack, phased roadmap, estimated weeks, hours saved/month, and projected ROI).

---

## 2. Technical Stack Choices
- **Framework:** Next.js 16 (App Router) — enables server-side rendering, API routes, and zero-config deployment on Vercel.
- **Language:** TypeScript (strict mode) — guarantees end-to-end type safety between the estimation engine, API route, and React UI.
- **Styling:** Tailwind CSS — utility-first dark-mode-first UI with responsive grid layouts and minimal bundle size.
- **Backend API:** Next.js Route Handler (`POST /api/estimate`, `GET /api/estimate`) — validates incoming payloads and computes deterministic architecture blueprints.

---

## 3. Implementation Details
1. **Domain & Estimation Engine (`src/lib/cynbit-estimator.ts`):**
   - Models Cynbit's 4 core service pillars and maps each to proprietary accelerators (`Revio`, `TenantEase`, `Cynbit Studio`).
   - Applies organization scale (`startup`, `growth`, `enterprise`) and delivery speed (`fast-track`, `standard`, `flexible`) multipliers to compute realistic delivery timelines, monthly hours saved, and projected ROI.
2. **REST API Endpoint (`src/app/api/estimate/route.ts`):**
   - Validates `goal`, `scale`, and `timeline` against strict allowlists, returning `400 Bad Request` on invalid input and `200 OK` with a structured `EstimateResponse` JSON payload.
3. **Interactive UI (`src/components/ProjectEstimator.tsx`):**
   - Debounced live updates to `/api/estimate`, loading/error states, one-click **Copy Blueprint**, and an **Architecture Call** CTA.

---

## 4. Verification & Results
- **ESLint (`npm run lint`):** Passed with 0 errors and 0 warnings.
- **Production Build (`npm run build`):** Compiled cleanly with TypeScript and Next.js App Router.
- **Deployment Ready:** Ready for one-click deployment on Vercel or Netlify.
