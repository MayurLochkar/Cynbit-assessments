# Cynbit Technologies — Interactive AI Project Scope & ROI Estimator

A Next.js + TypeScript prototype built as part of the **Cynbit Assessment** to solve conversion and lead-qualification gaps on static engineering service websites.

---

## Problem Statement

Prospective clients visiting static agency or engineering service pages (such as `cynbit.in`) often face two key friction points:

1. **User Perspective (Conversion Gap):** Visitors struggle to map their business problem to the right service pillar or proprietary product, and have no visibility into expected delivery timelines, recommended tech stack, or projected ROI before committing to a generic "Contact Us" form.
2. **Developer & Sales Perspective (Lead Qualification Overhead):** Without structured pre-qualification, engineering teams receive vague inquiries that require multiple discovery calls just to scope basic requirements.

---

## Solution Implemented

An **Interactive AI Project Scope & ROI Estimator** embedded directly into the landing experience:

- Visitors select their **Primary Objective** (AI Automation & Autonomous Agents, Full-Stack Software Development, Cloud & DevOps, or Growth Infrastructure), **Organization Scale** (`startup`, `growth`, `enterprise`), and **Delivery Speed** (`fast-track`, `standard`, `flexible`).
- The app computes a real-time, deterministic **Architecture Blueprint** via `POST /api/estimate`, returning:
  - Recommended Cynbit proprietary accelerator (**Revio**, **TenantEase**, or **Cynbit Studio**)
  - Recommended tech stack & phased delivery roadmap
  - Estimated delivery weeks, monthly hours saved, and projected ROI
- Includes one-click **Copy Blueprint** and an **Architecture Call** CTA.

---

## Architecture & Key Files

- **`src/lib/cynbit-estimator.ts`** — Core domain model & estimation engine mapping Cynbit's 4 service pillars and proprietary accelerators with scale/timeline multipliers.
- **`src/app/api/estimate/route.ts`** — Next.js App Router REST API (`GET` & `POST /api/estimate`) with strict allowlist validation (`400 Bad Request` on invalid inputs, `200 OK` with structured `EstimateResponse`).
- **`src/components/ProjectEstimator.tsx`** — Interactive dark-mode-first UI with debounced live updates, loading/error states, and blueprint export.
- **`src/app/page.tsx`** — Landing page integrating the estimator.
- **`TECHNICAL_REPORT.md`** — Detailed technical report covering stack choices, implementation, and verification results.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4
- **Linting:** ESLint (`eslint-config-next`)

---

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Verification Commands

```bash
# Run ESLint
npm run lint

# Create production build
npm run build
```
