"use client";

import { useState, useEffect, useCallback } from "react";
import type {
  CompanyScale,
  EstimateResponse,
  ServiceGoal,
  TimelinePreference,
} from "@/lib/cynbit-estimator";

const GOAL_OPTIONS: {
  id: ServiceGoal;
  label: string;
  tag: string;
  desc: string;
}[] = [
  {
    id: "ai-agents",
    label: "AI Automation & Agents",
    tag: "Most Popular",
    desc: "Autonomous workflows, LLM integrations & RAG pipelines",
  },
  {
    id: "fullstack-saas",
    label: "Full-Stack Custom SaaS",
    tag: "High Scale",
    desc: "Multi-tenant web platforms, APIs & role-based dashboards",
  },
  {
    id: "cloud-devops",
    label: "Cloud & DevOps",
    tag: "99.9% SLA",
    desc: "Kubernetes, Terraform IaC, CI/CD & microservices",
  },
  {
    id: "growth-infra",
    label: "Growth & CRM Infra",
    tag: "ROI Focused",
    desc: "Technical SEO, conversion funnels & automated lead ops",
  },
];

const SCALE_OPTIONS: { id: CompanyScale; label: string; sub: string }[] = [
  { id: "startup", label: "Startup / MVP", sub: "1–25 team" },
  { id: "growth", label: "Growth Stage", sub: "25–150 team" },
  { id: "enterprise", label: "Enterprise", sub: "150+ multi-branch" },
];

const TIMELINE_OPTIONS: { id: TimelinePreference; label: string }[] = [
  { id: "fast-track", label: "Fast-Track" },
  { id: "standard", label: "Standard" },
  { id: "flexible", label: "Flexible" },
];

export default function ProjectEstimator() {
  const [goal, setGoal] = useState<ServiceGoal>("ai-agents");
  const [scale, setScale] = useState<CompanyScale>("growth");
  const [timeline, setTimeline] = useState<TimelinePreference>("standard");
  const [companyName, setCompanyName] = useState("");
  const [estimate, setEstimate] = useState<EstimateResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [booked, setBooked] = useState(false);

  const fetchEstimate = useCallback(async () => {
    setLoading(true);
    setError(null);
    setBooked(false);
    try {
      const res = await fetch("/api/estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ goal, scale, timeline, companyName }),
      });
      if (!res.ok) {
        const errData = (await res.json()) as { error?: string };
        throw new Error(errData.error ?? "Failed to generate estimate");
      }
      const data = (await res.json()) as EstimateResponse;
      setEstimate(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unexpected error");
    } finally {
      setLoading(false);
    }
  }, [goal, scale, timeline, companyName]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void fetchEstimate();
    }, 150);
    return () => clearTimeout(timer);
  }, [fetchEstimate]);

  const handleCopyBlueprint = async () => {
    if (!estimate) return;
    const text = [
      `Cynbit Architecture Blueprint (${estimate.id})`,
      `Service: ${estimate.serviceTitle}`,
      `Product Fit: ${estimate.productFit.name}`,
      `Timeline: ${estimate.estimatedWeeks} weeks | Est. Hours Saved: ${estimate.hoursSavedPerMonth}/mo | Projected ROI: ${estimate.projectedRoiPercent}%`,
      `Stack: ${[
        ...estimate.recommendedStack.frontend,
        ...estimate.recommendedStack.backend,
        ...estimate.recommendedStack.aiAndData,
        ...estimate.recommendedStack.cloudAndDb,
      ].join(", ")}`,
    ].join("\n");

    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="estimator"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-300">
            Interactive Prototype Feature
          </span>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            AI Project Scope &amp; ROI Estimator
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Configure your requirements to get an instant Cynbit architecture
            blueprint, tech stack, and ROI projection.
          </p>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left: Configuration Controls */}
        <div className="space-y-6 rounded-2xl border border-slate-800 bg-slate-900/70 p-6 lg:col-span-5">
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              1. Primary Objective
            </label>
            <div className="mt-3 grid gap-2.5">
              {GOAL_OPTIONS.map((opt) => {
                const active = goal === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setGoal(opt.id)}
                    className={`w-full rounded-xl border p-3.5 text-left transition ${
                      active
                        ? "border-cyan-400 bg-cyan-500/10 shadow-sm shadow-cyan-500/10"
                        : "border-slate-800 bg-slate-950/60 hover:border-slate-700"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-white">
                        {opt.label}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                          active
                            ? "bg-cyan-400/20 text-cyan-300"
                            : "bg-slate-800 text-slate-400"
                        }`}
                      >
                        {opt.tag}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-400">{opt.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              2. Organization Scale
            </label>
            <div className="mt-2.5 grid grid-cols-3 gap-2">
              {SCALE_OPTIONS.map((opt) => {
                const active = scale === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setScale(opt.id)}
                    className={`rounded-xl border px-3 py-2.5 text-center transition ${
                      active
                        ? "border-cyan-400 bg-cyan-500/10 text-white"
                        : "border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-700"
                    }`}
                  >
                    <div className="text-xs font-semibold">{opt.label}</div>
                    <div className="mt-0.5 text-[10px] text-slate-400">
                      {opt.sub}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              3. Delivery Speed
            </label>
            <div className="mt-2.5 grid grid-cols-3 gap-2">
              {TIMELINE_OPTIONS.map((opt) => {
                const active = timeline === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setTimeline(opt.id)}
                    className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                      active
                        ? "border-cyan-400 bg-cyan-500/10 text-white"
                        : "border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-700"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label
              htmlFor="companyName"
              className="text-xs font-semibold uppercase tracking-wider text-slate-400"
            >
              4. Company Name (Optional)
            </label>
            <input
              id="companyName"
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="e.g. Acme Logistics"
              className="mt-2 w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
            />
          </div>
        </div>

        {/* Right: Live Blueprint Output */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/70 p-6 lg:col-span-7">
          {error ? (
            <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
              {error}
            </div>
          ) : !estimate ? (
            <div className="flex h-64 items-center justify-center text-sm text-slate-400">
              Generating Cynbit blueprint...
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-cyan-400">
                      {estimate.id}
                    </span>
                    {loading && (
                      <span className="text-xs text-slate-400">
                        Updating...
                      </span>
                    )}
                  </div>
                  <h3 className="mt-1 text-xl font-bold text-white">
                    {estimate.serviceTitle}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    {estimate.summary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyBlueprint}
                  className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-cyan-400 hover:text-white"
                >
                  {copied ? "Copied!" : "Copy Blueprint"}
                </button>
              </div>

              {/* KPI Strip */}
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5">
                  <div className="text-[11px] text-slate-400">Est. Delivery</div>
                  <div className="mt-1 text-xl font-bold text-white">
                    {estimate.estimatedWeeks} Weeks
                  </div>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5">
                  <div className="text-[11px] text-slate-400">
                    Manual Hours Saved
                  </div>
                  <div className="mt-1 text-xl font-bold text-cyan-300">
                    {estimate.hoursSavedPerMonth} hrs/mo
                  </div>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5">
                  <div className="text-[11px] text-slate-400">Projected ROI</div>
                  <div className="mt-1 text-xl font-bold text-emerald-400">
                    {estimate.projectedRoiPercent}%
                  </div>
                </div>
              </div>

              {/* Proprietary Product Fit */}
              <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  Recommended Cynbit Accelerator: {estimate.productFit.name}
                </div>
                <p className="mt-1 text-xs text-slate-300">
                  {estimate.productFit.reason}
                </p>
              </div>

              {/* Tech Stack */}
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Recommended Architecture Stack
                </div>
                <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                  {(
                    [
                      ["Frontend", estimate.recommendedStack.frontend],
                      ["Backend", estimate.recommendedStack.backend],
                      ["AI & Data", estimate.recommendedStack.aiAndData],
                      ["Cloud & DB", estimate.recommendedStack.cloudAndDb],
                    ] as const
                  ).map(([group, items]) => (
                    <div
                      key={group}
                      className="rounded-xl border border-slate-800 bg-slate-950/50 p-3"
                    >
                      <div className="text-[11px] font-medium text-slate-400">
                        {group}
                      </div>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {items.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md bg-slate-800 px-2 py-0.5 text-[11px] text-slate-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Roadmap */}
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Phased Delivery Roadmap
                </div>
                <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
                  {estimate.roadmap.map((step) => (
                    <div
                      key={step.phase}
                      className="rounded-xl border border-slate-800 bg-slate-950/50 p-3"
                    >
                      <div className="text-xs font-semibold text-white">
                        {step.phase}
                      </div>
                      <div className="text-[10px] font-medium text-cyan-400">
                        {step.duration}
                      </div>
                      <p className="mt-1 text-[11px] text-slate-400">
                        {step.deliverable}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* CTA Footer */}
          <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-4 sm:flex-row">
            <span className="text-xs text-slate-400">
              Ready to build this with Cynbit&apos;s engineering team?
            </span>
            <button
              type="button"
              onClick={() => setBooked(true)}
              className="w-full rounded-xl bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 sm:w-auto"
            >
              {booked
                ? "Architecture Call Requested ✓"
                : "Book Architecture Call"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
