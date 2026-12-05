import { Target, Lightbulb, GraduationCap, Sprout, MapPin, Mail, ArrowRight } from 'lucide-react';
import { team } from '@/data/catalog';
import { useStore } from '@/store/StoreContext';

export function AboutPage() {
  const { navigate } = useStore();

  const values = [
    {
      icon: Sprout,
      title: 'Sustainability first',
      desc: 'Every system we ship is solar-powered and grid-independent by default.',
    },
    {
      icon: GraduationCap,
      title: 'Education as engine',
      desc: 'We teach the engineers who will build India’s automation future.',
    },
    {
      icon: Lightbulb,
      title: 'Built in the lab, proven in the field',
      desc: 'Our hardware is designed in our Kolkata lab and tested on real farms.',
    },
  ];

  return (
    <div className="mx-auto max-w-7xl animate-fade-in px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-3xl bg-forest-950 p-8 text-white sm:p-12">
        <div className="hero-grid absolute inset-0 opacity-90" />
        <div className="pattern-dots absolute inset-0 opacity-30" />
        <div className="relative max-w-2xl">
          <span className="chip border border-leaf-400/30 bg-leaf-500/10 text-leaf-300">
            <Target className="h-3 w-3" /> About Us
          </span>
          <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
            Agritech & automation, independent and India-built
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-forest-100/80">
            FarmJADU Technologies Pvt. Ltd. is an independent Kolkata-based startup building
            solar-powered precision irrigation systems and hands-on engineering courses. We bridge
            the gap between classroom theory and industrial execution — from a single balcony pot to
            a multi-acre field.
          </p>
        </div>
      </div>

      {/* Mission stats */}
      <div className="mt-10 grid gap-5 sm:grid-cols-3">
        {[
          { v: '5+', l: 'Irrigation systems shipped' },
          { v: '3', l: 'Engineering courses live' },
          { v: 'Kolkata', l: 'Designed & supported in West Bengal' },
        ].map((s, i) => (
          <div
            key={i}
            className="rounded-2xl border border-forest-100 bg-white p-6 text-center"
            style={{ animation: `fade-up 0.5s ease-out ${i * 0.08}s both` }}
          >
            <p className="font-display text-3xl font-extrabold text-leaf-600">{s.v}</p>
            <p className="mt-1 text-sm text-forest-600">{s.l}</p>
          </div>
        ))}
      </div>

      {/* Values */}
      <section className="mt-14">
        <p className="eyebrow">What we stand for</p>
        <h2 className="section-title mt-2">Our values</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {values.map((v, i) => {
            const Icon = v.icon;
            return (
              <div key={i} className="card p-6 hover:shadow-md">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-forest-50 text-forest-800">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-forest-900">{v.title}</h3>
                <p className="mt-2 text-sm text-forest-600">{v.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Team */}
      <section className="mt-14">
        <p className="eyebrow">The people</p>
        <h2 className="section-title mt-2">Our team</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {team.map((m, i) => (
            <div
              key={m.id}
              className="card flex flex-col items-center p-6 text-center hover:shadow-md"
              style={{ animation: `fade-up 0.5s ease-out ${i * 0.08}s both` }}
            >
              <div className="relative h-24 w-24 overflow-hidden rounded-full bg-forest-100 shadow-lg ring-4 ring-leaf-500/20">
                <img
                  src={m.image}
                  alt={m.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-forest-900">{m.name}</h3>
              <p className="mt-0.5 text-sm font-semibold text-leaf-600">{m.role}</p>
              <p className="mt-2 text-sm text-forest-600">{m.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="mt-14">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-leaf-500 to-forest-700 p-8 text-white sm:p-10">
          <div className="pattern-dots absolute inset-0 opacity-20" />
          <div className="relative grid gap-6 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="font-display text-3xl font-extrabold">Let’s grow together</h2>
              <p className="mt-2 text-white/85">
                Questions about a system, a course, or a bulk order for your farm? Reach out — we
                reply to every inquiry.
              </p>
              <div className="mt-4 space-y-2 text-sm">
                <a href="mailto:farmjadu@gmail.com" className="flex items-center gap-2 font-semibold hover:text-leaf-200">
                  <Mail className="h-4 w-4" /> farmjadu@gmail.com
                </a>
                <p className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" /> Kolkata, West Bengal, India
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <button onClick={() => navigate('shop')} className="rounded-full bg-white px-6 py-3 text-sm font-bold text-forest-900 hover:bg-forest-50">
                Shop Systems <ArrowRight className="ml-1 inline h-4 w-4" />
              </button>
              <button
                onClick={() => navigate('courses')}
                className="rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur hover:bg-white/20"
              >
                Browse Courses
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}