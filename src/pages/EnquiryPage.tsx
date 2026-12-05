import { useState } from 'react';
import {
  Mail,
  MapPin,
  MessageCircle,
  Send,
  CheckCircle2,
  Phone,
  User,
  HelpCircle,
  Clock,
  ArrowRight,
} from 'lucide-react';
import { useStore } from '@/store/StoreContext';

const ENQUIRY_TOPICS = [
  'Smart Irrigation System Quote',
  'Bulk / Commercial Farm Deployment',
  'Engineering Courses & Training',
  'Research / Pilot Collaboration',
  'Technical Support & General Question',
];

export function EnquiryPage() {
  const { addEnquiry, navigate } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState(ENQUIRY_TOPICS[0]);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    addEnquiry({
      name,
      email,
      phone,
      topic,
      message,
      source: 'Enquiry Page',
    });
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-7xl animate-fade-in px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-forest-950 p-8 text-white sm:p-12">
        <div className="hero-grid absolute inset-0 opacity-90" />
        <div className="pattern-dots absolute inset-0 opacity-30" />
        <div className="relative max-w-2xl">
          <span className="chip border border-leaf-400/30 bg-leaf-500/10 text-leaf-300">
            <HelpCircle className="h-3 w-3" /> Enquiry & Consultation
          </span>
          <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
            Ask our engineering & agritech team
          </h1>
          <p className="mt-4 text-base leading-relaxed text-forest-100/80 sm:text-lg">
            Need help choosing the right solar irrigation kit, planning a multi-acre field
            deployment, or enrolling in our PLC and MATLAB courses? Send us an enquiry below.
          </p>
        </div>
      </div>

      {/* Main Grid */}
      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Enquiry Form */}
        <div className="card p-6 sm:p-8 lg:col-span-7">
          {submitted ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="grid h-16 w-16 place-items-center rounded-full bg-leaf-100 text-leaf-600">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <h2 className="mt-4 font-display text-2xl font-extrabold text-forest-900">
                Enquiry Received!
              </h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-forest-600">
                Thank you for reaching out to FarmJADU Technologies. Our team in Kolkata has
                logged your enquiry and will respond via email shortly.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="btn-primary"
                >
                  Send Another Enquiry
                </button>
                <button
                  type="button"
                  onClick={() => navigate('shop')}
                  className="btn-ghost"
                >
                  Explore Smart Systems <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : (
            <>
              <p className="eyebrow">Direct Message</p>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-forest-900">
                Submit an Enquiry
              </h2>
              <p className="mt-1 text-sm text-forest-600">
                Fill out the form below — our specialists review every message directly.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-forest-500">
                      Your Name *
                    </label>
                    <div className="mt-1 flex items-center gap-2 rounded-xl border border-forest-200 bg-white px-3 py-2.5 focus-within:border-leaf-500">
                      <User className="h-4 w-4 text-forest-400" />
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full name"
                        className="w-full bg-transparent text-sm outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-forest-500">
                      Email Address *
                    </label>
                    <div className="mt-1 flex items-center gap-2 rounded-xl border border-forest-200 bg-white px-3 py-2.5 focus-within:border-leaf-500">
                      <Mail className="h-4 w-4 text-forest-400" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full bg-transparent text-sm outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-forest-500">
                      Phone / WhatsApp (Optional)
                    </label>
                    <div className="mt-1 flex items-center gap-2 rounded-xl border border-forest-200 bg-white px-3 py-2.5 focus-within:border-leaf-500">
                      <Phone className="h-4 w-4 text-forest-400" />
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full bg-transparent text-sm outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-forest-500">
                      Enquiry Topic *
                    </label>
                    <select
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-forest-200 bg-white px-3 py-2.5 text-sm font-semibold text-forest-900 outline-none focus:border-leaf-500"
                    >
                      {ENQUIRY_TOPICS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-forest-500">
                    Your Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your balcony/farm area, number of plants, or course questions..."
                    className="mt-1 w-full rounded-xl border border-forest-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-leaf-500"
                  />
                </div>

                <button type="submit" className="btn-primary w-full py-3">
                  <Send className="h-4 w-4" /> Send Enquiry
                </button>
              </form>
            </>
          )}
        </div>

        {/* Contact Info Sidebar */}
        <div className="space-y-5 lg:col-span-5">
          <div className="card p-6">
            <h3 className="font-display text-lg font-bold text-forest-900">Direct Contact</h3>
            <p className="mt-1 text-sm text-forest-600">
              Prefer emailing directly? Reach our support and engineering desk anytime.
            </p>
            <div className="mt-4 space-y-3 text-sm">
              <a
                href="mailto:farmjadu@gmail.com"
                className="flex items-center gap-3 rounded-xl border border-forest-100 bg-forest-50/60 p-3.5 font-semibold text-forest-900 transition-colors hover:border-leaf-400 hover:bg-leaf-50"
              >
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-leaf-500 text-white">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-normal text-forest-500">Official Email</p>
                  <p className="font-bold text-forest-900">farmjadu@gmail.com</p>
                </div>
              </a>

              <div className="flex items-center gap-3 rounded-xl border border-forest-100 bg-forest-50/60 p-3.5">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-forest-800 text-leaf-400">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-forest-500">Headquarters & Lab</p>
                  <p className="font-semibold text-forest-900">Kolkata, West Bengal, India</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-forest-100 bg-forest-50/60 p-3.5">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-tech-600 text-white">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-forest-500">Response Window</p>
                  <p className="font-semibold text-forest-900">Within 24 business hours</p>
                </div>
              </div>
            </div>
          </div>

          <div className="card border-leaf-200 bg-gradient-to-br from-forest-900 to-forest-800 p-6 text-white">
            <div className="flex items-center gap-2 text-leaf-300">
              <MessageCircle className="h-5 w-5" />
              <span className="text-xs font-bold uppercase tracking-wider">Community</span>
            </div>
            <h3 className="mt-2 font-display text-lg font-bold">
              FarmJADU WhatsApp Community
            </h3>
            <p className="mt-1 text-sm text-forest-200">
              Connect with urban gardeners, farmers, and automation learners across West Bengal.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-amber-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-amber-300" />
              Status: Coming Soon
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}