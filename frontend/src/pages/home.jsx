import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  Check,
  CheckCircle2,
  ChevronRight,
  Layers3,
  PackageCheck,
  ScanLine,
  Sparkles,
  TrendingUp,
  Warehouse,
} from "lucide-react";

const features = [
  {
    icon: Layers3,
    title: "One source of truth",
    description: "See every product, location, and movement in one calm workspace.",
    tone: "blue",
  },
  {
    icon: ScanLine,
    title: "Scan to stay accurate",
    description: "Make receiving, picking, and dispatch faster with QR-first workflows.",
    tone: "orange",
  },
  {
    icon: TrendingUp,
    title: "Decide before it is urgent",
    description: "Surface stock risks early with clear analytics and smart alerts.",
    tone: "emerald",
  },
];

const metrics = [
  { label: "Inventory value", value: "₹24.8L", change: "+12.8%", icon: PackageCheck },
  { label: "Orders this month", value: "1,284", change: "+8.4%", icon: BarChart3 },
  { label: "Stock accuracy", value: "98.6%", change: "+2.1%", icon: CheckCircle2 },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f9fc] text-slate-950">
      <nav className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-3"
          aria-label="StockPilot home"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-950 text-white shadow-lg shadow-slate-950/15">
            <Warehouse className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="text-xl font-extrabold tracking-[-0.04em]">StockPilot</span>
        </button>

        <div className="hidden items-center gap-8 text-sm font-semibold text-slate-600 md:flex">
          <a className="transition-colors hover:text-slate-950" href="#platform">Platform</a>
          <a className="transition-colors hover:text-slate-950" href="#features">Features</a>
          <a className="transition-colors hover:text-slate-950" href="#results">Results</a>
        </div>

        <button
          type="button"
          onClick={() => navigate("/login")}
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-slate-950 px-5 text-sm font-bold text-white transition-transform hover:-translate-y-0.5 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
        >
          Open workspace
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </nav>

      <section id="platform" className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-14 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-10 lg:pb-28 lg:pt-20">
        <div className="pointer-events-none absolute -left-48 top-24 h-96 w-96 rounded-full bg-blue-200/45 blur-3xl" />
        <div className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-emerald-100/70 blur-3xl" />
        <div className="relative">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-extrabold uppercase tracking-[0.16em] text-emerald-700">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Inventory, in sync
          </div>
          <h1 className="max-w-2xl text-5xl font-extrabold leading-[1.02] tracking-[-0.065em] text-slate-950 sm:text-6xl lg:text-[5.25rem]">
            Move stock with{" "}
            <span className="text-emerald-600">confidence.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600 sm:text-xl">
            StockPilot gives warehouses and the shops they serve a shared, live view of what is moving, what is selling, and what needs attention next.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 text-base font-bold text-white shadow-lg shadow-emerald-600/20 transition-all hover:-translate-y-0.5 hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
            >
              Explore the demo
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
            <a
              href="#features"
              className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 text-base font-bold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
            >
              See how it works
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-slate-500">
            {["Live stock visibility", "QR-ready workflows", "Built for teams"].map((item) => (
              <span key={item} className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="relative lg:pl-4">
          <div className="absolute -right-8 -top-8 h-24 w-24 rounded-2xl border border-slate-200 bg-white/60 [background-image:radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:10px_10px]" />
          <div className="relative rounded-[2rem] border border-slate-200 bg-slate-950 p-3 shadow-2xl shadow-slate-900/15">
            <div className="overflow-hidden rounded-[1.4rem] bg-[#f8fafc]">
              <div className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4">
                <div className="flex items-center gap-2.5">
                  <div className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  <span className="text-sm font-extrabold tracking-tight text-slate-900">Warehouse overview</span>
                </div>
                <span className="rounded-md bg-emerald-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700">Live</span>
              </div>
              <div className="grid gap-3 p-4 sm:grid-cols-3">
                {metrics.map(({ label, value, change, icon: Icon }) => (
                  <div key={label} className="rounded-xl border border-slate-200 bg-white p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400"><Icon className="h-4 w-4" aria-hidden="true" /></span>
                      <span className="text-[10px] font-bold text-emerald-600">{change}</span>
                    </div>
                    <p className="mt-5 text-xl font-extrabold tracking-tight text-slate-900">{value}</p>
                    <p className="mt-1 text-[11px] font-medium text-slate-500">{label}</p>
                  </div>
                ))}
              </div>
              <div className="grid gap-3 p-4 pt-0 lg:grid-cols-[1.25fr_0.75fr]">
                <div className="rounded-xl border border-slate-200 bg-white p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Stock movement</p>
                      <p className="mt-1 text-sm font-bold text-slate-800">Last 7 days</p>
                    </div>
                    <BarChart3 className="h-5 w-5 text-slate-300" aria-hidden="true" />
                  </div>
                  <div className="mt-6 flex h-32 items-end gap-2">
                    {[42, 58, 48, 76, 63, 92, 82, 100, 72, 88, 68, 96].map((height, index) => (
                      <div key={index} className="flex-1 rounded-t-md bg-emerald-100" style={{ height: `${height}%` }}>
                        <div className="h-[65%] w-full rounded-t-md bg-emerald-500" style={{ opacity: 0.45 + index / 25 }} />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-900 p-5 text-white">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Attention needed</p>
                  <p className="mt-4 text-4xl font-extrabold tracking-tight">08</p>
                  <p className="mt-1 text-xs text-slate-400">items below reorder point</p>
                  <div className="mt-6 flex items-center gap-2 text-xs font-bold text-orange-300">
                    <span className="h-2 w-2 rounded-full bg-orange-400" />
                    Review alerts
                    <ArrowRight className="ml-auto h-3.5 w-3.5" aria-hidden="true" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-emerald-600">Everything in rhythm</p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.045em] text-slate-950 sm:text-4xl">A clearer way to run the everyday.</h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">Replace scattered sheets and late surprises with simple tools your whole operation can actually use.</p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {features.map(({ icon: Icon, title, description, tone }) => (
              <article key={title} className="rounded-2xl border border-slate-200 bg-[#fbfcfe] p-7 transition-transform hover:-translate-y-1">
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${tone === "blue" ? "bg-blue-100 text-blue-700" : tone === "orange" ? "bg-orange-100 text-orange-700" : "bg-emerald-100 text-emerald-700"}`}>
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-7 text-xl font-extrabold tracking-tight text-slate-900">{title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{description}</p>
                <a href="#results" className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-slate-900 hover:text-emerald-700">
                  Learn more <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="results" className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:px-10 lg:py-28">
        <div>
          <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-emerald-600">Made for momentum</p>
          <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.045em] text-slate-950 sm:text-4xl">Less chasing. More moving forward.</h2>
          <p className="mt-5 max-w-md text-lg leading-8 text-slate-600">From the first scan to the final dispatch, StockPilot keeps the signal clear so your team can act on it.</p>
          <button type="button" onClick={() => navigate("/login")} className="mt-8 inline-flex items-center gap-2 text-sm font-extrabold text-slate-950 hover:text-emerald-700">
            See the workspace <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            ["01", "Know what is available", "Live inventory across products, warehouses, and stores."],
            ["02", "Act before stock-outs", "Smart reorder signals keep fast-moving items moving."],
            ["03", "Keep every handoff clean", "A traceable flow from receiving to sale."],
            ["04", "Give every team clarity", "Focused views for admins, operators, and shop owners."],
          ].map(([number, title, description]) => (
            <div key={number} className="rounded-2xl border border-slate-200 bg-white p-6">
              <span className="font-mono text-xs font-bold text-emerald-600">{number}</span>
              <h3 className="mt-6 text-lg font-extrabold tracking-tight text-slate-900">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <div className="flex items-center gap-2 font-extrabold text-slate-900"><Warehouse className="h-4 w-4" aria-hidden="true" />StockPilot</div>
          <p>Inventory, in sync.</p>
          <button type="button" onClick={() => navigate("/login")} className="font-bold text-slate-900 hover:text-emerald-700">Open workspace <ArrowRight className="ml-1 inline h-3.5 w-3.5" aria-hidden="true" /></button>
        </div>
      </footer>
    </main>
  );
}
