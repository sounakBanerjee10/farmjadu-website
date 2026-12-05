import { useState } from 'react';
import {
  HeartPulse,
  Clock,
  Sparkles,
  CheckCircle2,
  Bell,
  ArrowRight,
  Cpu,
  ShieldCheck,
  MessageSquare,
} from 'lucide-react';
import { healthcareProducts } from '@/data/catalog';
import { useStore } from '@/store/StoreContext';

export function HealthcarePage() {
  const { navigate } = useStore();
  const [notifiedIds, setNotifiedIds] = useState<string[]>([]);

  const handleNotify = (id: string) => {
    if (!notifiedIds.includes(id)) {
      setNotifiedIds((prev) => [...prev, id]);
    }
  };

  return (
    <div className="mx-auto max-w-7xl animate-fade-in px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-forest-950 via-forest-900 to-tech-900 p-8 text-white sm:p-12">
        <div className="hero-grid pointer-events-none absolute inset-0 opacity-85" />
        <div className="pattern-dots pointer-events-none absolute inset-0 opacity-30" />
        <div className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-tech-400/20 blur-3xl" />

        <div className="relative z-10 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="chip border border-tech-400/40 bg-tech-500/20 text-tech-200 backdrop-blur">
              <HeartPulse className="h-3.5 w-3.5" /> FarmJADU Health Tech &amp; Biomedical Instrumentation
            </span>
            <span className="chip bg-amber-400 font-extrabold text-forest-950">
              <Clock className="h-3 w-3" /> Upcoming Product Line
            </span>
          </div>

          <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
            Health Tech &amp; Biopotential Systems
          </h1>
          <p className="mt-4 text-base leading-relaxed text-forest-100/85 sm:text-lg">
            Extending our instrumentation and control engineering into non-invasive health
            monitoring, neuromuscular movement mimicking, and biomimetic pressure sensing. All
            systems below are currently in R&amp;D validation and opening soon for clinical and
            research orders.
          </p>
        </div>
      </div>

      {/* Status Notice Strip */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-tech-200 bg-tech-50/70 px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-tech-600 text-white">
            <Cpu className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-bold text-forest-900">
              Pre-Launch R&amp;D Showcase — Direct Purchasing Coming Soon
            </p>
            <p className="text-xs text-forest-600">
              Interested in academic collaboration, prototype evaluation, or early-access updates?
              Register for launch alerts or reach out to our Kolkata R&amp;D team.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => navigate('enquiry')}
          className="inline-flex items-center gap-1.5 rounded-full bg-forest-800 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-forest-700"
        >
          <MessageSquare className="h-3.5 w-3.5" /> R&amp;D / Prototype Enquiry
        </button>
      </div>

      {/* 3 Health Tech Products Grid */}
      <div className="mt-10 grid gap-8 lg:grid-cols-3">
        {healthcareProducts.map((item, idx) => {
          const Icon = item.icon;
          const isNotified = notifiedIds.includes(item.id);

          return (
            <article
              key={item.id}
              className="card group flex flex-col overflow-hidden border-forest-100 hover:-translate-y-1 hover:shadow-xl"
              style={{ animation: `fade-up 0.5s ease-out ${idx * 0.08}s both` }}
            >
              {/* Custom Signal / Biomedical Visual Header */}
              <div className={`relative h-48 overflow-hidden bg-gradient-to-br ${item.gradient} p-5 text-white`}>
                <div className="pattern-dots pointer-events-none absolute inset-0 opacity-25" />

                <svg
                  viewBox="0 0 300 60"
                  className="pointer-events-none absolute bottom-2 left-0 w-full opacity-25"
                  fill="none"
                >
                  <path
                    d="M0 35 H65 L78 12 L92 52 L106 24 L118 35 H185 L198 10 L212 50 L225 26 L238 35 H300"
                    stroke="white"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                <div className="relative z-10 flex items-start justify-between gap-2">
                  <span className="chip bg-white/15 text-white ring-1 ring-white/25 backdrop-blur-md">
                    {item.domainTag}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide text-forest-950 shadow-md">
                    <Clock className="h-3 w-3" /> Coming Soon
                  </span>
                </div>

                <div className="relative z-10 mt-5 flex items-center gap-3.5">
                  <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/30 backdrop-blur-md transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-7 w-7 text-white" strokeWidth={1.8} />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-white/75">
                      System 0{idx + 1}
                    </p>
                    <p className="text-sm font-semibold leading-snug text-white/95">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6">
                <h2 className="font-display text-xl font-extrabold leading-snug text-forest-900">
                  {item.name}
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-forest-600">
                  {item.description}
                </p>

                {/* Key Technical Highlights */}
                <div className="mt-5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-forest-500">
                    Key Capabilities &amp; Architecture
                  </p>
                  <ul className="mt-2.5 space-y-2">
                    {item.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs font-medium text-forest-700">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-leaf-600" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technical Specs Box */}
                <div className="mt-5 rounded-2xl border border-forest-100 bg-forest-50/60 p-3.5">
                  <div className="grid grid-cols-2 gap-2.5">
                    {item.specs.map((s, i) => (
                      <div key={i}>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-forest-400">
                          {s.label}
                        </p>
                        <p className="text-xs font-bold text-forest-900">{s.value}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Coming Soon Purchase Area */}
                <div className="mt-6 border-t border-forest-100 pt-4">
                  <div className="mb-3 flex items-center justify-between text-xs">
                    <span className="font-semibold text-forest-500">Availability Status</span>
                    <span className="inline-flex items-center gap-1.5 font-extrabold text-amber-700">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-amber-500" />
                      Coming Soon
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      disabled
                      className="inline-flex flex-1 cursor-not-allowed items-center justify-center gap-1.5 rounded-full border border-forest-200 bg-forest-100/80 px-3 py-2.5 text-xs font-bold text-forest-500"
                    >
                      <Clock className="h-3.5 w-3.5" /> Buy · Coming Soon
                    </button>

                    <button
                      type="button"
                      onClick={() => handleNotify(item.id)}
                      className={`inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-bold transition-all ${
                        isNotified
                          ? 'bg-leaf-100 text-leaf-800 ring-1 ring-leaf-300'
                          : 'bg-forest-800 text-white hover:bg-forest-700'
                      }`}
                    >
                      {isNotified ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5 text-leaf-600" /> Notified
                        </>
                      ) : (
                        <>
                          <Bell className="h-3.5 w-3.5" /> Notify Me
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Bottom R&D Collaboration Banner */}
      <div className="mt-14 rounded-3xl bg-gradient-to-r from-forest-900 via-forest-800 to-tech-800 p-8 text-white sm:p-10">
        <div className="grid items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-leaf-300">
              <Sparkles className="h-3.5 w-3.5" /> Biomedical Instrumentation &amp; Control
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">
              Interested in Clinical Trials or Academic Collaboration?
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-forest-100/85">
              Our instrumentation and control engineers are actively refining signal acquisition,
              therapy response protocols, and biomedical sensor calibration. Reach out to partner
              with us ahead of public release.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <button
              type="button"
              onClick={() => navigate('enquiry')}
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-forest-900 shadow-lg transition-all hover:bg-forest-50"
            >
              <ShieldCheck className="h-4 w-4 text-leaf-600" /> Connect With R&amp;D Team{' '}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}