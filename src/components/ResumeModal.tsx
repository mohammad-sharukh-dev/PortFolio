import { motion, AnimatePresence } from 'framer-motion';
import { Printer, X, Mail, Phone, MapPin } from 'lucide-react';
import {
  PROFILE,
  CORE_COMPETENCIES,
  SKILL_CATEGORIES,
  WORK_EXPERIENCE,
} from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/45 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[88vh] overflow-y-auto rounded-3xl bg-white border border-slate-200 shadow-2xl text-slate-800"
          >
            {/* Top Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 bg-white/95 backdrop-blur-xl border-b border-slate-200">
              <div className="font-display font-bold text-slate-950">
                Resume Summary — {PROFILE.name}
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-cyan-50 text-cyan-800 border border-cyan-200 hover:bg-cyan-100 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print / Save PDF
                </button>
                <button
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Resume Content */}
            <div className="p-6 sm:p-8 space-y-7">
              {/* Header */}
              <div className="text-center border-b border-slate-200 pb-6">
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950">
                  {PROFILE.name.toUpperCase()}
                </h2>
                <p className="text-cyan-700 font-semibold mt-1">{PROFILE.role}</p>
                <div className="flex flex-wrap items-center justify-center gap-4 mt-3 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-fuchsia-600" />
                    {PROFILE.location}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-cyan-600" />
                    {PROFILE.phone}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-amber-600" />
                    {PROFILE.email}
                  </span>
                </div>
              </div>

              {/* Summary */}
              <div>
                <h3 className="text-xs font-mono font-semibold uppercase tracking-widest text-fuchsia-700 mb-2">
                  Professional Summary
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">{PROFILE.summary}</p>
              </div>

              {/* Core Competencies */}
              <div>
                <h3 className="text-xs font-mono font-semibold uppercase tracking-widest text-fuchsia-700 mb-2">
                  Core Competencies
                </h3>
                <div className="flex flex-wrap gap-2">
                  {CORE_COMPETENCIES.map((c) => (
                    <span
                      key={c}
                      className="px-3 py-1 rounded-lg text-xs bg-slate-100 border border-slate-200 text-slate-800 font-medium"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              {/* Technical Skills */}
              <div>
                <h3 className="text-xs font-mono font-semibold uppercase tracking-widest text-fuchsia-700 mb-3">
                  Technical Skills
                </h3>
                <div className="space-y-2 text-sm">
                  {SKILL_CATEGORIES.map((cat) => (
                    <div key={cat.id}>
                      <span className="font-semibold text-slate-950">{cat.title}: </span>
                      <span className="text-slate-700">{cat.items.join(', ')}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Work Experience */}
              <div>
                <h3 className="text-xs font-mono font-semibold uppercase tracking-widest text-fuchsia-700 mb-3">
                  Work Experience
                </h3>
                <div className="space-y-5">
                  {WORK_EXPERIENCE.map((job) => (
                    <div key={job.id} className="space-y-3">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div className="font-semibold text-slate-950">
                          {job.company} — <span className="text-cyan-700">{job.role}</span>
                        </div>
                        <div className="text-xs font-mono text-slate-500">{job.period}</div>
                      </div>
                      {job.engagements.map((eng) => (
                        <div key={eng.client} className="pl-3 border-l-2 border-slate-200 space-y-1.5">
                          <div className="text-sm font-semibold text-amber-700">
                            Client: {eng.client}
                          </div>
                          <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-700">
                            {eng.highlights.map((h, idx) => (
                              <li key={idx}>{h}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div className="pt-4 border-t border-slate-200">
                <h3 className="text-xs font-mono font-semibold uppercase tracking-widest text-fuchsia-700 mb-1.5">
                  Education
                </h3>
                <div className="text-sm text-slate-900 font-medium">
                  {PROFILE.education.degree} — {PROFILE.education.institution} (
                  {PROFILE.education.year})
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
