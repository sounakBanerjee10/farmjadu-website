import { useState } from 'react';
import {
  Mail,
  MapPin,
  MessageCircle,
  Send,
  Sprout,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  FileText,
  X,
} from 'lucide-react';
import { Logo } from '@/components/Logo';
import { useStore } from '@/store/StoreContext';
import type { PageId } from '@/store/StoreContext';

export function Footer() {
  const { navigate, addEnquiry } = useStore();
  const [formOpen, setFormOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [legalTab, setLegalTab] = useState<'privacy' | 'terms' | null>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    addEnquiry({
      name: form.name,
      email: form.email,
      topic: 'Quick Footer Inquiry',
      message: form.message,
      source: 'Footer Form',
    });
    setSent(true);
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setSent(false), 4000);
  };

  const go = (p: PageId) => navigate(p);

  return (
    <footer className="relative mt-20 overflow-hidden bg-forest-950 text-forest-100">
      <div className="hero-grid pointer-events-none absolute inset-0 opacity-90" />
      <div className="pattern-dots pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-white/95 p-5 shadow-xl">
              <Logo />
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-forest-700">
                FarmJADU Technologies Pvt. Ltd. — an independent agritech, smart electronics &amp;
                automation startup based in Kolkata, India. We build solar-powered precision
                irrigation, biomedical &amp; health tech prototypes, and hands-on engineering courses.
              </p>
              <div className="mt-4 space-y-2 text-sm text-forest-700">
                <a
                  href="mailto:farmjadu@gmail.com"
                  className="inline-flex items-center gap-2 font-semibold text-forest-800 hover:text-leaf-600"
                >
                  <Mail className="h-4 w-4 text-leaf-600" /> farmjadu@gmail.com
                </a>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-leaf-600" />
                  Kolkata, West Bengal, India
                </div>
              </div>
            </div>
          </div>

          {/* Links */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-sm font-bold uppercase tracking-widest text-leaf-400">
              Explore
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { id: 'home' as PageId, label: 'Home' },
                { id: 'shop' as PageId, label: 'Green Tech' },
                { id: 'courses' as PageId, label: 'Tech Courses' },
                { id: 'healthcare' as PageId, label: 'Health Tech (Coming Soon)' },
                { id: 'journals' as PageId, label: 'Journals' },
                { id: 'about' as PageId, label: 'About Us' },
                { id: 'enquiry' as PageId, label: 'Enquiry' },
                { id: 'dashboard' as PageId, label: 'Dashboard' },
              ].map((l) => (
                <li key={l.id}>
                  <button
                    onClick={() => go(l.id)}
                    className="text-forest-200 transition-colors hover:text-leaf-400"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Email + WhatsApp */}
          <div className="lg:col-span-4">
            <h4 className="font-display text-sm font-bold uppercase tracking-widest text-leaf-400">
              Get in touch
            </h4>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                onClick={() => setFormOpen((v) => !v)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-leaf-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-leaf-600/30 transition-all hover:bg-leaf-600"
              >
                <Send className="h-4 w-4" />
                Quick inquiry form
              </button>
              <button
                onClick={() => go('enquiry')}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-white/20"
              >
                Full Enquiry Page <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>

            {formOpen && (
              <form
                onSubmit={submit}
                className="mt-4 animate-fade-up rounded-2xl border border-forest-800 bg-forest-900/70 p-4 backdrop-blur"
              >
                {sent ? (
                  <div className="flex items-center gap-2 rounded-xl bg-leaf-500/20 px-3 py-3 text-sm text-leaf-300">
                    <CheckCircle2 className="h-5 w-5 text-leaf-400" />
                    Thank you! We will reply from farmjadu@gmail.com shortly.
                  </div>
                ) : (
                  <div className="space-y-3">
                    <input
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full rounded-lg border border-forest-700 bg-forest-950/60 px-3 py-2 text-sm text-white placeholder-forest-400 outline-none focus:border-leaf-500"
                    />
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="Your email"
                      className="w-full rounded-lg border border-forest-700 bg-forest-950/60 px-3 py-2 text-sm text-white placeholder-forest-400 outline-none focus:border-leaf-500"
                    />
                    <textarea
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Your inquiry"
                      rows={3}
                      className="w-full rounded-lg border border-forest-700 bg-forest-950/60 px-3 py-2 text-sm text-white placeholder-forest-400 outline-none focus:border-leaf-500"
                    />
                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-leaf-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-leaf-600"
                    >
                      <Send className="h-4 w-4" /> Send inquiry
                    </button>
                  </div>
                )}
              </form>
            )}

            <a
              href="mailto:farmjadu@gmail.com"
              className="mt-4 flex items-center justify-between rounded-xl border border-white/25 bg-white/15 p-4 transition-all hover:border-leaf-400/60 hover:bg-white/20"
            >
              <div className="flex items-center gap-3">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-leaf-500/20 text-leaf-300">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-leaf-300">
                    Email Us Directly
                  </p>
                  <p className="text-sm font-bold text-white">farmjadu@gmail.com</p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-leaf-300" />
            </a>

            <div className="mt-3 rounded-xl border border-white/25 bg-white/15 p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <MessageCircle className="h-4 w-4 text-emerald-300" />
                Join our WhatsApp Community
              </div>
              <div className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-amber-300" />
                Status: Coming Soon
                <ArrowUpRight className="h-3 w-3 opacity-50" />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright + Terms of Service & Privacy Policy Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-forest-800 pt-6 text-xs text-forest-300 sm:flex-row">
          <div className="flex items-center gap-1.5">
            <Sprout className="h-3.5 w-3.5 text-leaf-500" />
            © {new Date().getFullYear()} FarmJADU Technologies Pvt. Ltd. — Kolkata, India
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setLegalTab('privacy')}
              className="inline-flex items-center gap-1 font-semibold text-forest-200 underline-offset-4 hover:text-leaf-400 hover:underline"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-leaf-400" /> Privacy Policy
            </button>
            <span className="text-forest-700">·</span>
            <button
              type="button"
              onClick={() => setLegalTab('terms')}
              className="inline-flex items-center gap-1 font-semibold text-forest-200 underline-offset-4 hover:text-leaf-400 hover:underline"
            >
              <FileText className="h-3.5 w-3.5 text-leaf-400" /> Terms of Service
            </button>
            <span className="hidden text-forest-700 sm:inline">·</span>
            <span className="text-forest-400">Crafted in Kolkata • Made in India</span>
          </div>
        </div>
      </div>

      {/* Terms of Service & Privacy Policy Modal */}
      {legalTab && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 text-forest-900">
          <div
            className="absolute inset-0 animate-fade-in bg-forest-950/75 backdrop-blur-sm"
            onClick={() => setLegalTab(null)}
          />
          <div className="relative flex max-h-[88vh] w-full max-w-3xl animate-scale-in flex-col overflow-hidden rounded-3xl bg-white shadow-2xl">
            {/* Modal Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-forest-100 px-6 py-4">
              <div className="flex rounded-xl bg-forest-50 p-1">
                <button
                  type="button"
                  onClick={() => setLegalTab('privacy')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold transition-all ${
                    legalTab === 'privacy'
                      ? 'bg-forest-800 text-white shadow-sm'
                      : 'text-forest-600 hover:text-forest-900'
                  }`}
                >
                  <ShieldCheck className="h-3.5 w-3.5" /> Privacy Policy
                </button>
                <button
                  type="button"
                  onClick={() => setLegalTab('terms')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold transition-all ${
                    legalTab === 'terms'
                      ? 'bg-forest-800 text-white shadow-sm'
                      : 'text-forest-600 hover:text-forest-900'
                  }`}
                >
                  <FileText className="h-3.5 w-3.5" /> Terms of Service
                </button>
              </div>

              <button
                type="button"
                onClick={() => setLegalTab(null)}
                className="grid h-9 w-9 place-items-center rounded-full bg-forest-50 text-forest-700 hover:bg-forest-100"
                aria-label="Close legal policy"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="overflow-y-auto px-6 py-6 sm:px-8">
              {legalTab === 'privacy' ? (
                <div className="space-y-4 text-sm leading-relaxed text-forest-700">
                  <div>
                    <p className="eyebrow">Effective Date: November 2026</p>
                    <h3 className="mt-1 font-display text-2xl font-extrabold text-forest-900">
                      Privacy Policy — FarmJADU Technologies Pvt. Ltd.
                    </h3>
                    <p className="mt-1 text-xs text-forest-500">
                      Aligned with India&apos;s Digital Personal Data Protection (DPDP) Act, 2023 &amp; Information Technology Rules.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-bold text-forest-900">1. Information We Collect</h4>
                    <p className="mt-1">
                      We collect only the information required to deliver our hardware, educational programs, and digital services: (a) account and profile details such as your name, email address, phone number, and delivery address; (b) order, course enrollment, attendance, and certificate records; (c) customer support tickets and enquiries; and (d) operational telemetry (such as soil moisture levels, water consumption, and fault alerts) from connected FarmJADU smart systems.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-bold text-forest-900">2. How We Use Your Information</h4>
                    <p className="mt-1">
                      Your information is used strictly to process hardware orders and site consultations, administer online, hybrid, and offline engineering courses, issue completion certificates, provide real-time system fault alerts, and improve our products through anonymized R&amp;D analytics. We never sell, rent, or trade your personal data to third-party advertisers.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-bold text-forest-900">3. Data Storage, Security &amp; Retention</h4>
                    <p className="mt-1">
                      All user accounts, telemetry logs, and transaction records are protected using encrypted transport protocols and role-based access controls. Personal data is retained only as long as necessary to fulfill active orders, warranty support, academic certification verification, or statutory compliance under Indian law.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-bold text-forest-900">4. Your Rights &amp; Grievance Officer</h4>
                    <p className="mt-1">
                      You may review, update, or request deletion of your personal profile information at any time via the Personal Info tab in your Customer Portal or by emailing our Grievance &amp; Data Protection Desk at{' '}
                      <a href="mailto:farmjadu@gmail.com" className="font-semibold text-leaf-700 underline">
                        farmjadu@gmail.com
                      </a>{' '}
                      (Kolkata, West Bengal, India).
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4 text-sm leading-relaxed text-forest-700">
                  <div>
                    <p className="eyebrow">Effective Date: November 2026</p>
                    <h3 className="mt-1 font-display text-2xl font-extrabold text-forest-900">
                      Terms of Service — FarmJADU Technologies Pvt. Ltd.
                    </h3>
                    <p className="mt-1 text-xs text-forest-500">
                      Please read these terms carefully before purchasing hardware, enrolling in courses, or using our portal.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-bold text-forest-900">1. Acceptance &amp; Scope</h4>
                    <p className="mt-1">
                      By accessing the FarmJADU website, creating an account, purchasing smart electronics or irrigation systems, or enrolling in technical training courses, you agree to these Terms of Service.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-bold text-forest-900">2. Smart Systems, Warranty &amp; Installation</h4>
                    <p className="mt-1">
                      Product specifications, pricing, and stock availability are subject to update. Each FarmJADU controller and kit carries the stated limited warranty (12 to 36 months depending on the model) against manufacturing defects, provided solar panels, sensors, and pumps are installed and operated in accordance with user documentation.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-bold text-forest-900">3. Engineering Courses &amp; Certification</h4>
                    <p className="mt-1">
                      Course enrollments grant access to scheduled Online, Hybrid, or Offline sessions and lab resources for the registered candidate only. Certificates of Completion are awarded upon meeting module completion and physical lab attendance criteria.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-bold text-forest-900">4. Upcoming Health Tech &amp; R&amp;D Systems</h4>
                    <p className="mt-1">
                      Biomedical and health tech products listed under &ldquo;Coming Soon&rdquo; are pre-launch R&amp;D showcases for academic and informational preview only and do not constitute commercial medical devices or clinical diagnostic advice prior to formal release and regulatory clearance.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-bold text-forest-900">5. Intellectual Property &amp; Governing Law</h4>
                    <p className="mt-1">
                      All hardware architectures, embedded firmware, course materials, logos, and website content are the intellectual property of FarmJADU Technologies Pvt. Ltd. These terms are governed by the laws of India, with exclusive jurisdiction in the courts of Kolkata, West Bengal.
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-forest-100 px-6 py-3.5 text-right">
              <button
                type="button"
                onClick={() => setLegalTab(null)}
                className="btn-primary px-6 py-2 text-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}