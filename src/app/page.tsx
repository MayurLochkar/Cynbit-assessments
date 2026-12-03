import ProjectEstimator from "@/components/ProjectEstimator";

const PRODUCTS = [
  {
    name: "Revio",
    badge: "Reputation & AI",
    description:
      "Centralized AI-first response engine, sentiment intelligence, and multi-location branch control for reputation-driven enterprises.",
  },
  {
    name: "TenantEase",
    badge: "PropTech SaaS",
    description:
      "Specialized SaaS platform automating property management, lease workflows, and tenant operations at scale.",
  },
  {
    name: "Cynbit Studio",
    badge: "Engineering Core",
    description:
      "Foundational development and creative workspace powering rapid full-stack delivery and autonomous agent deployments.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Top Navigation */}
      <header className="sticky top-0 z-20 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500 font-bold text-slate-950">
              C
            </div>
            <span className="text-base font-bold tracking-tight text-white">
              Cynbit<span className="text-cyan-400">.in</span>
            </span>
          </div>
          <nav className="hidden items-center gap-6 text-xs font-medium text-slate-300 sm:flex">
            <a href="#estimator" className="transition hover:text-white">
              Scope &amp; ROI Estimator
            </a>
            <a href="#products" className="transition hover:text-white">
              Product Suite
            </a>
            <a
              href="#estimator"
              className="rounded-lg bg-slate-800 px-3 py-1.5 text-white transition hover:bg-slate-700"
            >
              Launch Prototype
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <main>
        <section className="mx-auto max-w-6xl px-4 pt-14 pb-6 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900 px-3.5 py-1 text-xs text-slate-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Cynbit Website Conversion &amp; UX Improvement Prototype
          </div>
          <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Turn Static Service Pages into{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              Interactive Architecture Blueprints
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
            Instead of a generic &ldquo;Contact Us&rdquo; form, prospective
            clients can scope their AI automation, full-stack SaaS, or cloud
            project in real time—receiving an instant Cynbit tech stack,
            product fit, and ROI projection.
          </p>
        </section>

        {/* Interactive Improvement */}
        <ProjectEstimator />

        {/* Proprietary Product Suite */}
        <section
          id="products"
          className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8"
        >
          <h2 className="text-xl font-bold text-white sm:text-2xl">
            Cynbit Proprietary Ecosystem
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Accelerators integrated into the estimator&apos;s recommendations.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {PRODUCTS.map((product) => (
              <div
                key={product.name}
                className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5"
              >
                <span className="rounded-full bg-slate-800 px-2.5 py-0.5 text-[11px] font-medium text-cyan-300">
                  {product.badge}
                </span>
                <h3 className="mt-3 text-lg font-bold text-white">
                  {product.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {product.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800/80 py-6 text-center text-xs text-slate-500">
        Built with Next.js App Router, TypeScript &amp; Tailwind CSS — Full
        Stack Developer Intern Assessment Prototype for Cynbit Technologies.
      </footer>
    </div>
  );
}
