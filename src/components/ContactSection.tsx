import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Mail, MapPin, Phone, Send, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ContactSectionProps {
  onCopy: (text: string, label: string) => void;
  copiedField: string | null;
}

export function ContactSection({ onCopy, copiedField }: ContactSectionProps) {
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('Power Platform Opportunity / Project Inquiry');
  const [message, setMessage] = useState('');

  const handleComposeMail = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `Hi Mohammad Sharukh,\n\n${message || 'I reviewed your Power Platform portfolio and would love to connect.'}\n\nBest regards,\n${senderName || 'Recruiter / Hiring Team'}`;
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
  };

  return (
    <section id="contact" className="relative py-24 px-4 sm:px-6 overflow-hidden">
      {/* Ambient Light Prism Glow */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-96 bg-gradient-to-t from-fuchsia-100/50 via-cyan-50/40 to-transparent" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          className="rounded-[32px] p-[1.5px] bg-gradient-to-br from-fuchsia-400/60 via-cyan-400/50 to-amber-400/55 shadow-[0_24px_80px_rgba(15,23,42,0.08)]"
        >
          <div className="rounded-[30.5px] bg-white/95 backdrop-blur-2xl p-6 sm:p-10 lg:p-12 grid lg:grid-cols-12 gap-10">
            {/* Left Direct Contact Info */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-8">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-mono font-semibold mb-4">
                  <Sparkles className="w-3.5 h-3.5" />
                  LET&apos;S BUILD TOGETHER
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-950 leading-tight">
                  Ready to Architect Your{' '}
                  <span className="bg-gradient-to-r from-fuchsia-600 via-cyan-600 to-amber-500 bg-clip-text text-transparent">
                    Next Enterprise Solution
                  </span>
                </h2>
                <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
                  Looking for a seasoned Power Platform Developer across Power Apps, Power Automate,
                  Dataverse, AI Builder, Power BI, or Azure DevOps ALM? Reach out directly.
                </p>
              </div>

              <div className="space-y-3">
                {/* Email */}
                <button
                  onClick={() => onCopy(PROFILE.email, 'email')}
                  className="w-full flex items-center justify-between gap-3 p-4 rounded-2xl bg-slate-50/90 hover:bg-fuchsia-50/50 border border-slate-200 transition-all cursor-pointer group text-left"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-fuchsia-600 to-purple-600 flex items-center justify-center shrink-0 shadow-sm">
                      <Mail className="w-4 h-4 text-white" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11px] font-mono text-slate-500">EMAIL</div>
                      <div className="text-sm font-semibold text-slate-900 truncate">
                        {PROFILE.email}
                      </div>
                    </div>
                  </div>
                  {copiedField === 'email' ? (
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  ) : (
                    <Copy className="w-4 h-4 text-slate-400 group-hover:text-slate-800 shrink-0" />
                  )}
                </button>

                {/* Phone */}
                <button
                  onClick={() => onCopy(PROFILE.phone, 'phone')}
                  className="w-full flex items-center justify-between gap-3 p-4 rounded-2xl bg-slate-50/90 hover:bg-cyan-50/50 border border-slate-200 transition-all cursor-pointer group text-left"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shrink-0 shadow-sm">
                      <Phone className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <div className="text-[11px] font-mono text-slate-500">PHONE</div>
                      <div className="text-sm font-semibold text-slate-900">{PROFILE.phone}</div>
                    </div>
                  </div>
                  {copiedField === 'phone' ? (
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  ) : (
                    <Copy className="w-4 h-4 text-slate-400 group-hover:text-slate-800 shrink-0" />
                  )}
                </button>

                {/* Location */}
                <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shrink-0 shadow-sm">
                    <MapPin className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-slate-500">LOCATION</div>
                    <div className="text-sm font-semibold text-slate-900">{PROFILE.location}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Interactive Message Composer */}
            <form
              onSubmit={handleComposeMail}
              className="lg:col-span-7 rounded-2xl p-6 sm:p-8 bg-slate-50/80 border border-slate-200/90 space-y-5"
            >
              <div className="font-display font-bold text-xl text-slate-950">
                Send a Quick Message
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono font-semibold text-slate-600 mb-2">
                    YOUR NAME
                  </label>
                  <input
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-cyan-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono font-semibold text-slate-600 mb-2">
                    SUBJECT
                  </label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-cyan-500 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono font-semibold text-slate-600 mb-2">
                  PROJECT OR ROLE DETAILS
                </label>
                <textarea
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your Power Apps, Dataverse, Power Automate, or Power BI initiative..."
                  className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-fuchsia-500 transition-colors resize-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <span className="text-xs text-slate-500">
                  Opens your default email client pre-filled to {PROFILE.email}
                </span>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-fuchsia-600 via-violet-600 to-cyan-600 hover:brightness-110 shadow-md shadow-fuchsia-500/25 transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Launch Email Draft
                </button>
              </div>
            </form>
          </div>
        </motion.div>

        {/* Footer */}
        <footer className="mt-12 pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-mono">
          <div>
            © {new Date().getFullYear()} {PROFILE.name} • Power Platform Developer
          </div>
          <div>Noida, Uttar Pradesh, India • Built with React, Tailwind &amp; Framer Motion</div>
        </footer>
      </div>
    </section>
  );
}
