import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Blocks,
  Database,
  GitBranch,
  Globe,
  PlugZap,
  Shield,
  Compass,
  GraduationCap,
  Sparkles,
} from 'lucide-react';
import {
  SKILL_CATEGORIES,
  CORE_COMPETENCIES,
  PROFILE,
  type SkillCategory,
} from '../data/portfolioData';

const ACCENT_MAP: Record<
  SkillCategory['accent'],
  {
    border: string;
    badgeBg: string;
    iconBg: string;
    pill: string;
    glow: string;
    icon: typeof Blocks;
  }
> = {
  violet: {
    border: 'hover:border-fuchsia-400/70',
    badgeBg: 'text-fuchsia-700',
    iconBg: 'from-fuchsia-600 to-purple-600',
    pill: 'bg-fuchsia-50 text-fuchsia-800 border-fuchsia-200/90',
    glow: 'from-fuchsia-100/70 via-white to-white',
    icon: Blocks,
  },
  emerald: {
    border: 'hover:border-emerald-400/70',
    badgeBg: 'text-emerald-700',
    iconBg: 'from-emerald-500 to-teal-600',
    pill: 'bg-emerald-50 text-emerald-800 border-emerald-200/90',
    glow: 'from-emerald-100/70 via-white to-white',
    icon: Database,
  },
  cyan: {
    border: 'hover:border-cyan-400/70',
    badgeBg: 'text-cyan-700',
    iconBg: 'from-cyan-500 to-blue-600',
    pill: 'bg-cyan-50 text-cyan-800 border-cyan-200/90',
    glow: 'from-cyan-100/70 via-white to-white',
    icon: GitBranch,
  },
  sky: {
    border: 'hover:border-sky-400/70',
    badgeBg: 'text-sky-700',
    iconBg: 'from-sky-500 to-indigo-600',
    pill: 'bg-sky-50 text-sky-800 border-sky-200/90',
    glow: 'from-sky-100/70 via-white to-white',
    icon: Globe,
  },
  amber: {
    border: 'hover:border-amber-400/70',
    badgeBg: 'text-amber-700',
    iconBg: 'from-amber-500 to-orange-600',
    pill: 'bg-amber-50 text-amber-800 border-amber-200/90',
    glow: 'from-amber-100/70 via-white to-white',
    icon: PlugZap,
  },
  rose: {
    border: 'hover:border-rose-400/70',
    badgeBg: 'text-rose-700',
    iconBg: 'from-rose-500 to-pink-600',
    pill: 'bg-rose-50 text-rose-800 border-rose-200/90',
    glow: 'from-rose-100/70 via-white to-white',
    icon: Shield,
  },
  indigo: {
    border: 'hover:border-indigo-400/70',
    badgeBg: 'text-indigo-700',
    iconBg: 'from-indigo-500 to-violet-600',
    pill: 'bg-indigo-50 text-indigo-800 border-indigo-200/90',
    glow: 'from-indigo-100/70 via-white to-white',
    icon: Compass,
  },
};

export function SkillsBento() {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  const visibleCategories =
    selectedFilter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === selectedFilter);

  return (
    <section id="skills" className="relative py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-fuchsia-50 border border-fuchsia-200 text-fuchsia-700 text-xs font-mono font-semibold mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              TECHNICAL CAPABILITIES
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
              Full-Spectrum{' '}
              <span className="bg-gradient-to-r from-fuchsia-600 via-cyan-600 to-amber-500 bg-clip-text text-transparent">
                Power Platform Stack
              </span>
            </h2>
          </div>

          <p className="text-slate-600 text-sm sm:text-base max-w-md">
            Filter by engineering layer to inspect tools across low-code UI, Dataverse modeling,
            DevOps CI/CD, APIs/MCP, and enterprise governance.
          </p>
        </motion.div>

        {/* Interactive Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            onClick={() => setSelectedFilter('all')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
              selectedFilter === 'all'
                ? 'bg-gradient-to-r from-fuchsia-600 to-cyan-600 text-white border-transparent shadow-md shadow-fuchsia-500/20'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50 shadow-xs'
            }`}
          >
            All Domains ({SKILL_CATEGORIES.length})
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedFilter(cat.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                selectedFilter === cat.id
                  ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50 shadow-xs'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Bento Grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleCategories.map((category, idx) => {
            const theme = ACCENT_MAP[category.accent];
            const Icon = theme.icon;
            const spanClass =
              selectedFilter === 'all' && idx === 0 ? 'lg:col-span-2' : '';

            return (
              <motion.div
                layout
                key={category.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                whileHover={{ y: -4 }}
                className={`group relative rounded-3xl p-6 bg-white border border-slate-200/90 shadow-[0_10px_30px_rgba(15,23,42,0.05)] ${theme.border} transition-all overflow-hidden ${spanClass}`}
              >
                {/* Hover Top Glow */}
                <div
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${theme.glow} opacity-65 group-hover:opacity-100 transition-opacity`}
                />

                <div className="relative z-10 flex flex-col h-full justify-between gap-5">
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${theme.iconBg} flex items-center justify-center shadow-md`}
                        >
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h3 className="font-display font-bold text-lg text-slate-900">
                            {category.title}
                          </h3>
                          <p className="text-xs text-slate-500">{category.tagline}</p>
                        </div>
                      </div>
                      <span className={`font-mono text-xs font-semibold ${theme.badgeBg}`}>
                        {category.items.length} skills
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {category.items.map((skill) => (
                        <span
                          key={skill}
                          className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-transform group-hover:scale-[1.02] ${theme.pill}`}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Core Competencies + Education Row */}
        <div className="mt-8 grid lg:grid-cols-12 gap-5">
          {/* Core Competencies */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 rounded-3xl p-6 bg-white border border-slate-200/90 shadow-[0_10px_30px_rgba(15,23,42,0.05)]"
          >
            <div className="text-xs font-mono font-semibold uppercase tracking-wider text-cyan-700 mb-3">
              Core Competencies
            </div>
            <div className="flex flex-wrap gap-2.5">
              {CORE_COMPETENCIES.map((item) => (
                <span
                  key={item}
                  className="px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium text-slate-800 hover:border-cyan-400 transition-colors"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 rounded-3xl p-6 bg-gradient-to-br from-amber-50 via-white to-fuchsia-50 border border-amber-200/80 shadow-[0_10px_30px_rgba(15,23,42,0.05)] flex items-center gap-4"
          >
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shadow-md shadow-amber-500/20 shrink-0">
              <GraduationCap className="w-7 h-7 text-white" />
            </div>
            <div>
              <div className="text-xs font-mono font-semibold uppercase tracking-wider text-amber-700">
                Education • {PROFILE.education.year}
              </div>
              <div className="font-display font-bold text-lg text-slate-900 mt-0.5">
                {PROFILE.education.degree}
              </div>
              <div className="text-sm text-slate-600">{PROFILE.education.institution}</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
