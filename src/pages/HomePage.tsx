import { useState } from 'react';
import {
  ArrowRight,
  Sun,
  Cpu,
  Sprout,
  Sparkles,
  Droplets,
  ShoppingBag,
  GraduationCap,
  Tag,
  CircuitBoard,
  Factory,
  Calculator,
  CheckCircle2,
  Zap,
  Layers,
  Award,
  Gift,
  HeartPulse,
  Clock,
} from 'lucide-react';
import { useStore } from '@/store/StoreContext';
import { stats, advantages, formatINR, healthcareProducts } from '@/data/catalog';
import type { Product, Course } from '@/data/catalog';
import { ProductCard } from '@/components/ProductCard';
import { CourseCard } from '@/components/CourseCard';
import { DetailsModal } from '@/components/DetailsModal';

type HeroWindowTab = 'hardware' | 'courses' | 'healthcare' | 'offers';

export function HomePage() {
  const { navigate, liveProducts, liveCourses } = useStore();
  const [detailProduct, setDetailProduct] = useState<Product | null>(null);
  const [detailCourse, setDetailCourse] = useState<Course | null>(null);
  const [heroTab, setHeroTab] = useState<HeroWindowTab>('hardware');

  const startingPrice = liveProducts.length
    ? Math.min(...liveProducts.map((p) => p.price))
    : 1499;

  return (
    <div className="animate-fade-in">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden">
        <div className="hero-grid pointer-events-none absolute inset-0" />
        <div className="pattern-dots pointer-events-none absolute inset-0 opacity-40" />
        <div className="pointer-events-none absolute -left-24 top-16 h-80 w-80 rounded-full bg-leaf-500/20 blur-3xl" />
        <div className="pointer-events-none absolute right-0 top-32 h-96 w-96 rounded-full bg-tech-500/20 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-20 pt-28 sm:px-6 lg:px-8 lg:pb-24 lg:pt-36">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Column */}
            <div className="animate-fade-up lg:col-span-7">
              <span className="chip border border-leaf-400/30 bg-leaf-500/15 text-leaf-300 backdrop-blur">
                <Sparkles className="h-3.5 w-3.5" /> Green Tech · Health Tech · Tech Courses
              </span>

              <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-6xl">
                Smart Electronics &amp;
                <br />
                <span className="bg-gradient-to-r from-leaf-400 via-emerald-300 to-tech-400 bg-clip-text text-transparent">
                  Technical Automation
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-emerald-50/90 sm:text-lg">
                We build solar-powered precision irrigation kits, embedded electronics, and upcoming{' '}
                <span className="font-semibold text-white">
                  health tech monitoring systems
                </span>
                —paired with hands-on engineering courses in{' '}
                <span className="font-semibold text-white">
                  Circuit Prototyping, MATLAB Simulation, and Industrial PLC Automation
                </span>
                .
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate('shop')}
                  className="btn-accent cursor-pointer px-6 py-3.5 text-sm shadow-xl shadow-leaf-600/30"
                >
                  <ShoppingBag className="h-4 w-4" /> Explore Green Tech
                </button>
                <button
                  type="button"
                  onClick={() => navigate('courses')}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-white/30 bg-white/15 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition-all hover:-translate-y-0.5 hover:border-leaf-300 hover:bg-white/25"
                >
                  <GraduationCap className="h-4 w-4 text-leaf-300" /> Tech Courses
                </button>
                <button
                  type="button"
                  onClick={() => navigate('healthcare')}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-tech-300/40 bg-tech-500/20 px-6 py-3.5 text-sm font-semibold text-tech-100 backdrop-blur transition-all hover:-translate-y-0.5 hover:bg-tech-500/35"
                >
                  <HeartPulse className="h-4 w-4 text-tech-300" /> Health Tech (Coming Soon)
                </button>
              </div>

              <div className="mt-9 grid grid-cols-1 gap-3 border-t border-white/15 pt-6 text-white/85 sm:grid-cols-3">
                <div className="flex items-center gap-2.5 text-xs font-medium sm:text-sm">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-leaf-500/20 text-leaf-300">
                    <Cpu className="h-4 w-4" />
                  </span>
                  Smart Electronics &amp; Green Tech
                </div>
                <div className="flex items-center gap-2.5 text-xs font-medium sm:text-sm">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-tech-400/20 text-tech-300">
                    <HeartPulse className="h-4 w-4" />
                  </span>
                  Biomedical &amp; Health Tech
                </div>
                <div className="flex items-center gap-2.5 text-xs font-medium sm:text-sm">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-amber-400/20 text-amber-300">
                    <GraduationCap className="h-4 w-4" />
                  </span>
                  Offline, Hybrid &amp; Online Labs
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Floating Window Card */}
            <div className="relative lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-white/20 bg-forest-950/75 shadow-2xl shadow-black/40 backdrop-blur-xl">
                <div className="flex items-center justify-between border-b border-white/10 bg-white/5 px-5 py-3.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                    <span className="ml-2 text-xs font-semibold tracking-wide text-white/75">
                      FarmJADU Hub · Kolkata
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-leaf-500/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-leaf-300">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-leaf-400" /> Live
                  </span>
                </div>

                {/* 4 Interactive Tabs */}
                <div className="grid grid-cols-4 gap-1 border-b border-white/10 bg-black/20 p-2">
                  <button
                    type="button"
                    onClick={() => setHeroTab('hardware')}
                    className={`rounded-xl py-2 text-[11px] font-bold transition-all ${
                      heroTab === 'hardware'
                        ? 'bg-leaf-500 text-white shadow'
                        : 'text-white/70 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    Green Tech
                  </button>
                  <button
                    type="button"
                    onClick={() => setHeroTab('courses')}
                    className={`rounded-xl py-2 text-[11px] font-bold transition-all ${
                      heroTab === 'courses'
                        ? 'bg-tech-500 text-white shadow'
                        : 'text-white/70 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    Courses
                  </button>
                  <button
                    type="button"
                    onClick={() => setHeroTab('healthcare')}
                    className={`rounded-xl py-2 text-[11px] font-bold transition-all ${
                      heroTab === 'healthcare'
                        ? 'bg-emerald-500 text-white shadow'
                        : 'text-white/70 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    Health Tech
                  </button>
                  <button
                    type="button"
                    onClick={() => setHeroTab('offers')}
                    className={`rounded-xl py-2 text-[11px] font-bold transition-all ${
                      heroTab === 'offers'
                        ? 'bg-amber-500 text-white shadow'
                        : 'text-white/70 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    Offers 🔥
                  </button>
                </div>

                <div className="p-5">
                  {heroTab === 'hardware' && (
                    <div className="animate-fade-in space-y-3">
                      <FeatureRow
                        icon={<Sun className="h-5 w-5 text-amber-300" />}
                        title="Solar-Powered Irrigation Kits"
                        desc={`Grid-independent micro-drip & field stations starting at ${formatINR(startingPrice)}.`}
                      />
                      <FeatureRow
                        icon={<Cpu className="h-5 w-5 text-tech-300" />}
                        title="Smart Electronics & IoT Controllers"
                        desc="Expanding product line of custom sensor nodes & automation modules."
                      />
                      <FeatureRow
                        icon={<Sprout className="h-5 w-5 text-leaf-300" />}
                        title="Balcony-to-Field Scalability"
                        desc="Proven in urban rooftops and the 850 sq. ft. Eden Gardens pilot."
                      />
                      <button
                        type="button"
                        onClick={() => navigate('shop')}
                        className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-white/15 py-2.5 text-xs font-bold text-white transition-colors hover:bg-leaf-500"
                      >
                        Browse All Green Tech Systems <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}

                  {heroTab === 'courses' && (
                    <div className="animate-fade-in space-y-3">
                      <FeatureRow
                        icon={<CircuitBoard className="h-5 w-5 text-leaf-300" />}
                        title="Basic Electronics & Circuit Prototyping"
                        desc="Online · Hybrid · Offline (All 3 Modes) · 4 Weeks · Breadboard & lab skills."
                      />
                      <FeatureRow
                        icon={<Factory className="h-5 w-5 text-amber-300" />}
                        title="Industrial PLC Programming & Automation"
                        desc="Offline (In-Person) · 6 Weeks · Ladder logic, relays & actuators."
                      />
                      <FeatureRow
                        icon={<Calculator className="h-5 w-5 text-tech-300" />}
                        title="MATLAB Programming & Simulation"
                        desc="Online (Live + Recorded) · 6 Weeks · Simulink & control systems."
                      />
                      <button
                        type="button"
                        onClick={() => navigate('courses')}
                        className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-tech-500 py-2.5 text-xs font-bold text-white transition-colors hover:bg-tech-600"
                      >
                        View All Tech Courses <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}

                  {heroTab === 'healthcare' && (
                    <div className="animate-fade-in space-y-3">
                      <FeatureRow
                        icon={<HeartPulse className="h-5 w-5 text-rose-300" />}
                        title="Dermal Potential Mental Health & Music Therapy"
                        desc="Coming Soon · DAQ + serial terminal dermal analysis with post-therapy tracking."
                      />
                      <FeatureRow
                        icon={<Cpu className="h-5 w-5 text-tech-300" />}
                        title="Differential Dermal Potential SEMG System"
                        desc="Coming Soon · Neuromuscular biopotential sensing for body movement mimicking."
                      />
                      <FeatureRow
                        icon={<Droplets className="h-5 w-5 text-leaf-300" />}
                        title="Urinary Bladder Pressure Sensing System"
                        desc="Coming Soon · Biomimetic pressure sensing for bladder fullness notifications."
                      />
                      <button
                        type="button"
                        onClick={() => navigate('healthcare')}
                        className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 py-2.5 text-xs font-bold text-white transition-colors hover:bg-emerald-600"
                      >
                        Explore Upcoming Health Tech Line <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}

                  {heroTab === 'offers' && (
                    <div className="animate-fade-in space-y-3">
                      <div className="rounded-xl border border-amber-400/30 bg-amber-500/15 p-3.5">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                            Student Lab Benefit
                          </span>
                          <span className="rounded-full bg-amber-400 px-2 py-0.5 text-[10px] font-extrabold text-forest-950">
                            ACTIVE
                          </span>
                        </div>
                        <p className="mt-1 text-sm font-bold text-white">
                          Hands-On Hardware Lab Kit Access Included
                        </p>
                        <p className="mt-0.5 text-xs text-white/75">
                          Enroll in Circuit Prototyping (Online/Hybrid/Offline) or Industrial PLC batches with free lab component access &amp; certification.
                        </p>
                      </div>

                      <div className="rounded-xl border border-leaf-400/30 bg-leaf-500/15 p-3.5">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-leaf-300">
                          Early Adopter Offer
                        </span>
                        <p className="mt-1 text-sm font-bold text-white">
                          Free Site &amp; Setup Consultation in Kolkata
                        </p>
                        <p className="mt-0.5 text-xs text-white/75">
                          Complimentary sizing &amp; installation guidance with any Balcony Solar or Nursery Wireless system.
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => navigate('enquiry')}
                        className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 py-2.5 text-xs font-bold text-white transition-colors hover:bg-amber-600"
                      >
                        Claim Offer / Enquire Now <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave Divider */}
        <div className="pointer-events-none relative -mb-1">
          <svg viewBox="0 0 1440 80" className="block w-full" preserveAspectRatio="none">
            <path fill="#f7f9f7" d="M0,40 C320,80 720,0 1440,40 L1440,80 L0,80 Z" />
          </svg>
        </div>
      </section>

      {/* ONGOING OFFERS & LAUNCH HIGHLIGHTS */}
      <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-amber-100 text-amber-700">
              <Gift className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-amber-700">
                Ongoing Offers &amp; Batch Highlights
              </p>
              <h2 className="font-display text-xl font-extrabold text-forest-900">
                Current Launch Benefits for Students &amp; Growers
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => navigate('enquiry')}
            className="text-xs font-bold text-forest-700 hover:text-leaf-600"
          >
            Need a custom institutional quote? →
          </button>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <div className="group relative overflow-hidden rounded-2xl border border-amber-200/80 bg-gradient-to-br from-amber-50 via-white to-orange-50/40 p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-center justify-between">
              <span className="chip bg-amber-500 text-white">
                <Tag className="h-3 w-3" /> Engineering Batch Offer
              </span>
              <span className="text-xs font-bold text-amber-800">Online · Hybrid · Offline</span>
            </div>
            <h3 className="mt-3 font-display text-lg font-bold text-forest-900">
              Lab Hardware Access + Certificate
            </h3>
            <p className="mt-1.5 text-sm text-forest-600">
              Register for Industrial PLC Automation or Circuit Prototyping with full in-lab workbench access.
            </p>
            <button
              type="button"
              onClick={() => navigate('courses')}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-800 group-hover:text-amber-900"
            >
              Reserve Your Seat <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="group relative overflow-hidden rounded-2xl border border-leaf-200/80 bg-gradient-to-br from-leaf-50 via-white to-emerald-50/40 p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-center justify-between">
              <span className="chip bg-leaf-600 text-white">
                <Zap className="h-3 w-3" /> Green Tech Offer
              </span>
              <span className="text-xs font-bold text-leaf-700">Starts at {formatINR(startingPrice)}</span>
            </div>
            <h3 className="mt-3 font-display text-lg font-bold text-forest-900">
              Free Kolkata Setup Consultation
            </h3>
            <p className="mt-1.5 text-sm text-forest-600">
              Order any Balcony Solar or Home Garden Kit and get personalized emitter layout &amp; sensor calibration support.
            </p>
            <button
              type="button"
              onClick={() => navigate('shop')}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-leaf-700 group-hover:text-leaf-800"
            >
              Explore Kits <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="group relative overflow-hidden rounded-2xl border border-tech-200/80 bg-gradient-to-br from-tech-50 via-white to-cyan-50/40 p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-center justify-between">
              <span className="chip bg-tech-600 text-white">
                <HeartPulse className="h-3 w-3" /> Biomedical R&amp;D Division
              </span>
              <span className="text-xs font-bold text-tech-700">Coming Soon</span>
            </div>
            <h3 className="mt-3 font-display text-lg font-bold text-forest-900">
              Health Tech Electronics
            </h3>
            <p className="mt-1.5 text-sm text-forest-600">
              Preview our 3 upcoming biopotential &amp; pressure-sensing systems for mental wellness, SEMG, and bladder care.
            </p>
            <button
              type="button"
              onClick={() => navigate('healthcare')}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-tech-700 group-hover:text-tech-800"
            >
              View Health Tech Roadmap <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* THREE CORE PILLARS OF FARMJADU */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">What We Build &amp; Teach</p>
          <h2 className="section-title mt-2">Three Core Pillars of FarmJADU</h2>
          <p className="mt-3 text-forest-600">
            Combining Green Tech electronics &amp; precision irrigation, Health Tech
            instrumentation, and industry-ready engineering courses.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {/* Pillar 1 */}
          <div className="card relative flex flex-col justify-between overflow-hidden p-7">
            <div>
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-forest-800 text-leaf-400">
                  <Layers className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-leaf-600">
                    Pillar 01 · Green Tech
                  </span>
                  <h3 className="font-display text-lg font-extrabold text-forest-900">
                    Smart Electronics &amp; Irrigation
                  </h3>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-forest-600">
                Grid-independent solar irrigation controllers and modular embedded automation
                devices built for homes, nurseries, and commercial farms.
              </p>
              <ul className="mt-4 space-y-2 text-xs font-medium text-forest-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-leaf-600" />
                  Solar &amp; AC/DC micro-drip and solenoid controllers
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-leaf-600" />
                  LoRa wireless telemetry &amp; soil moisture probes
                </li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => navigate('shop')}
              className="btn-primary mt-6 w-full"
            >
              Explore Green Tech <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Pillar 2: Health Tech */}
          <div className="card relative flex flex-col justify-between overflow-hidden border-emerald-200 bg-gradient-to-br from-white to-emerald-50/35 p-7">
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-emerald-700 text-white">
                    <HeartPulse className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                      Pillar 02 · Health Tech
                    </span>
                    <h3 className="font-display text-lg font-extrabold text-forest-900">
                      Biomedical &amp; Bio-Signal Systems
                    </h3>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-forest-600">
                Biopotential and pressure-based instrumentation designed for mental wellness
                tracking, neuromuscular movement mimicking, and patient monitoring.
              </p>
              <ul className="mt-4 space-y-2 text-xs font-medium text-forest-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  Dermal potential mental health &amp; music therapy monitor
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  Dermal SEMG system &amp; urinary bladder pressure sensing
                </li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => navigate('healthcare')}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-700/20 transition-all hover:-translate-y-0.5 hover:bg-emerald-800"
            >
              Preview Health Tech (Coming Soon) <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Pillar 3: Tech Courses */}
          <div className="card relative flex flex-col justify-between overflow-hidden border-tech-200 bg-gradient-to-br from-white to-tech-50/35 p-7">
            <div>
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-tech-600 text-white">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-tech-600">
                    Pillar 03 · Tech Courses
                  </span>
                  <h3 className="font-display text-lg font-extrabold text-forest-900">
                    Engineering &amp; PLC Courses
                  </h3>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-forest-600">
                Mentor-led programs bridging classroom theory with real breadboard prototyping,
                MATLAB simulation, and industrial PLC ladder logic.
              </p>
              <ul className="mt-4 space-y-2 text-xs font-medium text-forest-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-tech-600" />
                  Online, Hybrid &amp; Offline Circuit Prototyping labs
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-tech-600" />
                  In-person Industrial PLC &amp; live MATLAB training
                </li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => navigate('courses')}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-tech-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-tech-600/20 transition-all hover:-translate-y-0.5 hover:bg-tech-700"
            >
              Browse Tech Courses <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* FEATURED TECH COURSES */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-forest-100 bg-gradient-to-br from-forest-50 via-white to-tech-50/50 p-6 sm:p-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="chip bg-tech-100 text-tech-800">
                <Award className="h-3.5 w-3.5" /> Certified Technical Training
              </span>
              <h2 className="section-title mt-2">Hands-on Engineering Courses</h2>
              <p className="mt-2 max-w-2xl text-forest-600">
                Master circuit hardware, engineering simulation, and industrial PLC automation
                through practical lab sessions and structured modules.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('courses')}
              className="inline-flex items-center gap-1.5 rounded-full bg-forest-800 px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-forest-700"
            >
              View Full Curriculum <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {liveCourses.map((c, i) => (
              <CourseCard key={c.id} course={c} index={i} onDetails={setDetailCourse} />
            ))}
          </div>
        </div>
      </section>

      {/* GREEN TECH CATALOG PREVIEW */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Green Tech Hardware Lineup</p>
            <h2 className="section-title mt-2">Irrigation &amp; Automation Systems</h2>
            <p className="mt-1 text-sm text-forest-600">
              Deployable today for balconies, gardens, and farms—with new smart electronic devices on the roadmap.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('shop')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-700 hover:text-leaf-600"
          >
            View all systems <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {liveProducts.slice(0, 3).map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} onDetails={setDetailProduct} />
          ))}
        </div>
      </section>

      {/* UPCOMING HEALTH TECH SYSTEMS PREVIEW */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-tech-200/80 bg-gradient-to-br from-forest-950 via-forest-900 to-tech-900 p-6 text-white sm:p-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="chip border border-tech-400/30 bg-tech-500/20 text-tech-200">
                <HeartPulse className="h-3.5 w-3.5" /> Upcoming Health Tech Division
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl">
                Health Tech Instrumentation
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-forest-100/80 sm:text-base">
                Three upcoming biomedical systems engineered by our instrumentation &amp; control
                researchers—opening soon for clinical and institutional deployment.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('healthcare')}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-xs font-extrabold text-forest-900 transition-colors hover:bg-forest-50"
            >
              View All Health Tech Systems <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {healthcareProducts.map((hc) => {
              const Icon = hc.icon;
              return (
                <div
                  key={hc.id}
                  onClick={() => navigate('healthcare')}
                  className="group cursor-pointer rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur transition-all hover:-translate-y-1 hover:border-tech-300/50 hover:bg-white/10"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="grid h-10 w-10 place-items-center rounded-xl bg-tech-500/25 text-tech-200">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-forest-950">
                      <Clock className="h-3 w-3" /> Coming Soon
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold leading-snug text-white group-hover:text-leaf-300">
                    {hc.name}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-forest-100/75">
                    {hc.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-tech-300 group-hover:text-white">
                    Inspect Specifications <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY PRECISION AUTOMATION MATTERS */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Real-World Impact</p>
          <h2 className="section-title mt-2">Why Precision Automation Matters</h2>
          <p className="mt-3 text-forest-600">
            The resource challenge—and how sensor-driven electronics change the equation.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {stats.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={i}
                className="relative overflow-hidden rounded-2xl border border-forest-100 bg-gradient-to-br from-white to-forest-50/40 p-6"
                style={{ animation: `fade-up 0.5s ease-out ${i * 0.1}s both` }}
              >
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-forest-800 text-leaf-400">
                  <Icon className="h-6 w-6" />
                </div>
                <p className="mt-4 font-display text-4xl font-extrabold text-forest-900">
                  {s.value}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-forest-600">{s.label}</p>
              </div>
            );
          })}
        </div>

        <div className="relative mt-10 overflow-hidden rounded-3xl bg-forest-900 p-8 text-white sm:p-10">
          <div className="pattern-dots pointer-events-none absolute inset-0 opacity-20" />
          <div className="relative z-10 grid gap-8 lg:grid-cols-4">
            <div className="lg:col-span-1">
              <p className="eyebrow text-leaf-400">The FarmJADU Answer</p>
              <h3 className="mt-2 font-display text-2xl font-extrabold leading-tight">
                Engineered in the lab, proven in the field.
              </h3>
              <button
                type="button"
                onClick={() => navigate('shop')}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-leaf-400 hover:text-leaf-300"
              >
                Explore systems <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <div className="grid gap-5 sm:grid-cols-3 lg:col-span-3">
              {advantages.map((a, i) => {
                const Icon = a.icon;
                return (
                  <div key={i} className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
                    <Icon className="h-7 w-7 text-leaf-400" />
                    <p className="mt-3 font-bold">{a.title}</p>
                    <p className="mt-1 text-sm text-forest-100/75">{a.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM CTA BAND */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-forest-900 via-forest-800 to-leaf-700 p-8 text-center text-white sm:p-12">
          <div className="pattern-dots pointer-events-none absolute inset-0 opacity-20" />
          <div className="relative z-10">
            <Droplets className="mx-auto h-8 w-8 text-leaf-300" />
            <h2 className="mt-4 font-display text-3xl font-extrabold">
              Build Smarter Systems &amp; Engineering Skills
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-white/85">
              Start with a {formatINR(startingPrice)} Green Tech irrigation kit, explore our upcoming
              Health Tech systems, or enroll in hands-on Tech Courses.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => navigate('shop')}
                className="rounded-full bg-white px-6 py-3 text-sm font-bold text-forest-900 shadow-lg hover:bg-forest-50"
              >
                Explore Green Tech
              </button>
              <button
                type="button"
                onClick={() => navigate('courses')}
                className="rounded-full bg-leaf-500 px-6 py-3 text-sm font-bold text-white shadow-lg hover:bg-leaf-600"
              >
                Explore Tech Courses
              </button>
              <button
                type="button"
                onClick={() => navigate('healthcare')}
                className="rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur hover:bg-white/20"
              >
                Health Tech (Coming Soon)
              </button>
            </div>
          </div>
        </div>
      </section>

      <DetailsModal
        product={detailProduct}
        course={detailCourse}
        onClose={() => {
          setDetailProduct(null);
          setDetailCourse(null);
        }}
      />
    </div>
  );
}

function FeatureRow({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="flex items-start gap-3 rounded-xl bg-white/5 p-3 ring-1 ring-white/10 transition-colors hover:bg-white/10">
      <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/10">{icon}</div>
      <div>
        <p className="text-sm font-bold text-white">{title}</p>
        <p className="mt-0.5 text-xs leading-relaxed text-white/70">{desc}</p>
      </div>
    </div>
  );
}