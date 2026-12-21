import { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Building2, Calendar, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import { WORK_EXPERIENCE } from '../data/portfolioData';

export function ExperienceTimeline() {
  const [expandedClients, setExpandedClients] = useState<Record<string, boolean>>({
    'Eli Lilly and Company': true,
    'Becton, Dickinson and Company (BD)': true,
    'National Health Service (NHS)': true,
  });

  const toggleClient = (clientName: string) => {
    setExpandedClients((prev) => ({
      ...prev,
      [clientName]: !prev[clientName],
    }));
  };

  return (
    <section id="experience" className="relative py-24 px-4 sm:px-6 bg-slate-100/70 border-y border-slate-200/80">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          className="mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-700 text-xs font-mono font-semibold mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            CAREER PROGRESSION
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
            Enterprise{' '}
            <span className="bg-gradient-to-r from-cyan-600 via-fuchsia-600 to-amber-500 bg-clip-text text-transparent">
              Work Experience
            </span>
          </h2>
          <p className="text-slate-600 mt-2 max-w-2xl text-sm sm:text-base">
            5 years of progressive delivery across global pharmaceutical, MedTech, and UK public
            healthcare environments.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative pl-6 sm:pl-10 space-y-12">
          {/* Glowing Vertical Line */}
          <div className="absolute left-2 sm:left-4 top-2 bottom-2 w-[2.5px] bg-gradient-to-b from-fuchsia-500 via-cyan-500 to-amber-500 rounded-full opacity-75" />

          {WORK_EXPERIENCE.map((job, jobIndex) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: jobIndex * 0.1 }}
              className="relative"
            >
              {/* Timeline Node */}
              <div className="absolute -left-[25px] sm:-left-[33px] top-1.5 w-5 h-5 rounded-full bg-white border-2 border-cyan-500 flex items-center justify-center shadow-[0_0_12px_rgba(6,182,212,0.45)]">
                <div className="w-2 h-2 rounded-full bg-fuchsia-500" />
              </div>

              {/* Company Header Card */}
              <div className="rounded-3xl p-6 sm:p-8 bg-white border border-slate-200/90 shadow-[0_14px_45px_rgba(15,23,42,0.06)]">
                <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-slate-200/80">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-2">
                      <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-gradient-to-r from-fuchsia-50 to-cyan-50 text-cyan-800 border border-cyan-200">
                        {job.badge}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-600">
                        <Calendar className="w-3.5 h-3.5 text-fuchsia-600" />
                        {job.period}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-950">
                      {job.company}
                    </h3>
                    <div className="text-base font-semibold bg-gradient-to-r from-cyan-700 to-fuchsia-700 bg-clip-text text-transparent mt-0.5">
                      {job.role}
                    </div>
                  </div>
                </div>

                {/* Client Engagements */}
                <div className="mt-6 space-y-5">
                  {job.engagements.map((eng) => {
                    const isExpanded = expandedClients[eng.client] ?? true;

                    return (
                      <div
                        key={eng.client}
                        className="rounded-2xl bg-slate-50/80 border border-slate-200/85 overflow-hidden transition-colors hover:border-slate-300"
                      >
                        {/* Top Accent Strip */}
                        <div className={`h-1.5 w-full bg-gradient-to-r ${eng.accentColor}`} />

                        <div className="p-5 sm:p-6">
                          <button
                            onClick={() => toggleClient(eng.client)}
                            className="w-full flex items-start sm:items-center justify-between gap-4 text-left cursor-pointer"
                          >
                            <div className="flex items-start gap-3">
                              <div className="p-2.5 rounded-xl bg-white border border-slate-200 shadow-xs mt-0.5 sm:mt-0">
                                <Building2 className="w-4 h-4 text-cyan-600" />
                              </div>
                              <div>
                                <div className="text-lg font-display font-bold text-slate-900">
                                  Client: {eng.client}
                                </div>
                                <div className="text-xs font-mono text-slate-500 mt-0.5">
                                  {eng.domain}
                                </div>
                              </div>
                            </div>

                            <span className="p-2 rounded-lg bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 shrink-0">
                              {isExpanded ? (
                                <ChevronUp className="w-4 h-4" />
                              ) : (
                                <ChevronDown className="w-4 h-4" />
                              )}
                            </span>
                          </button>

                          {/* Tags */}
                          <div className="flex flex-wrap gap-2 mt-4">
                            {eng.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-white text-slate-700 border border-slate-200 shadow-2xs"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>

                          {/* Highlights */}
                          {isExpanded && (
                            <motion.ul
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              className="mt-5 space-y-3 pt-4 border-t border-slate-200/80"
                            >
                              {eng.highlights.map((item, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed"
                                >
                                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </motion.ul>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
