import { ArrowRight, BarChart3, Boxes, ShieldCheck, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TitanMark } from '@/components/ui/TitanMark';

const capabilities = [
  { icon: BarChart3, title: 'Demand forecasting', text: 'See demand signals before they become stock-outs.' },
  { icon: Boxes, title: 'Inventory intelligence', text: 'Prioritize replenishment decisions with clear, explainable risk.' },
  { icon: ShieldCheck, title: 'Human-reviewed actions', text: 'Keep your team in control of every operational decision.' },
];

export default function LandingPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f8fc] text-slate-950">
      <div className="absolute inset-x-0 top-0 -z-0 h-[440px] bg-[radial-gradient(circle_at_20%_10%,#c7d2fe_0%,transparent_35%),radial-gradient(circle_at_80%_0%,#bfdbfe_0%,transparent_30%)]" />
      <div className="relative z-10 mx-auto max-w-6xl px-6 py-6 sm:px-10">
        <header className="flex items-center justify-between">
          <Link to="/" aria-label="Titan AI home" className="flex items-center gap-2 font-bold tracking-tight">
            <TitanMark size={30} decorative />
            <span>TITAN AI</span>
          </Link>
          <Link to="/auth" className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold shadow-sm transition hover:border-indigo-500 hover:text-indigo-700">
            Sign in
          </Link>
        </header>

        <section className="grid min-h-[470px] items-center gap-10 py-20 lg:grid-cols-[1.15fr_.85fr]">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white/80 px-3 py-1 text-sm font-medium text-indigo-700 shadow-sm">
              <Sparkles size={15} /> Supply-chain intelligence
            </p>
            <h1 className="max-w-3xl text-5xl font-bold leading-[1.05] tracking-[-0.045em] sm:text-6xl">
              Turn inventory signals into your next best move.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              Titan AI brings demand, inventory, and lead-time data into one clear workspace so teams can forecast risk and act with confidence.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/auth" className="inline-flex items-center gap-2 rounded-xl bg-indigo-700 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-700/20 transition hover:bg-indigo-800">
                Open workspace <ArrowRight size={17} />
              </Link>
              <Link to="/auth/register" className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold transition hover:border-indigo-500">
                Create account
              </Link>
            </div>
          </div>
          <div className="rounded-3xl border border-white/90 bg-slate-950 p-6 text-white shadow-2xl shadow-indigo-950/20 sm:p-8">
            <p className="text-sm font-medium text-indigo-200">Today’s inventory pulse</p>
            <p className="mt-3 text-4xl font-bold">94.2%</p>
            <p className="text-sm text-slate-400">forecast confidence across active products</p>
            <div className="mt-8 space-y-4">
              <div className="rounded-2xl bg-white/10 p-4"><span className="text-sm text-slate-300">Replenishment priority</span><p className="mt-1 text-xl font-semibold">14 items need review</p></div>
              <div className="h-2 rounded-full bg-white/10"><div className="h-2 w-[74%] rounded-full bg-cyan-400" /></div>
              <p className="text-xs text-slate-400">Demo workspace — decisions remain human-reviewed.</p>
            </div>
          </div>
        </section>

        <section className="grid gap-4 pb-16 md:grid-cols-3">
          {capabilities.map(({ icon: Icon, title, text }) => (
            <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <Icon className="text-indigo-700" size={24} />
              <h2 className="mt-4 font-semibold">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
