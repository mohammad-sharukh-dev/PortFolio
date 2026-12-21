import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Cpu, Layers, ShieldCheck, Sparkles } from 'lucide-react';
import { ARCHITECTURE_BLUEPRINTS } from '../data/portfolioData';
import { BLUEPRINT_THEMES, BLUEPRINT_TOPOLOGIES } from './blueprintThemes';
import { BlueprintTopologyDiagram } from './BlueprintTopologyDiagram';
import { BlueprintMiniMockup } from './BlueprintMiniMockup';

export function ArchitectureExplorer() {
  const [activeId, setActiveId] = useState(ARCHITECTURE_BLUEPRINTS[0].id);
  const [stageMouse, setStageMouse] = useState({ x: 50, y: 35, active: false });
  const shouldReduceMotion = useReducedMotion();

  const active =
    ARCHITECTURE_BLUEPRINTS.find((b) => b.id === activeId) ?? ARCHITECTURE_BLUEPRINTS[0];
  const theme =
    BLUEPRINT_THEMES[active.id] ?? BLUEPRINT_THEMES['lilly-ai-platform'];
  const topology =
    BLUEPRINT_TOPOLOGIES[active.id] ?? BLUEPRINT_TOPOLOGIES['lilly-ai-platform'];

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setStageMouse({ x, y, active: true });
  };

  return (
    <section id="blueprints" className="relative py-24 px-4 sm:px-8 lg:px-12 overflow-hidden">
      {/* Subtle Animated SVG Orbital / Isometric Accent Behind Header */}
      <div
        className="pointer-events-none absolute top-4 right-0 w-[520px] h-[340px] opacity-65"
        aria-hidden="true"
      >
        <svg viewBox="0 0 520 340" className="w-full h-full">
          <g className="text-slate-300/45" stroke="currentColor" fill="none">
            <circle cx="360" cy="120" r="76" strokeDasharray="4 6" />
            <circle
              cx="360"
              cy="120"
              r="128"
              strokeDasharray="6 8"
              className="origin-[360px_120px] animate-spin-slow"
            />
            <circle cx="360" cy="120" r="182" strokeOpacity="0.55" />
            <path d="M 140 220 L 280 140 L 420 220 L 280 300 Z" strokeOpacity="0.45" />
            <path d="M 200 185 L 280 140 L 360 185" strokeOpacity="0.45" />
          </g>
        </svg>
      </div>

      <div className="relative z-10 w-full">
        {/* Header */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-xs font-mono font-semibold mb-3">
              <Cpu className="w-3.5 h-3.5" />
              SOLUTION BLUEPRINTS
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
              Interactive{' '}
              <span className="bg-gradient-to-r from-amber-500 via-fuchsia-600 to-cyan-600 bg-clip-text text-transparent">
                Architecture Explorer
              </span>
            </h2>
          </div>

          <p className="text-slate-600 text-sm sm:text-base max-w-xl">
            Select an enterprise delivery blueprint to inspect how Power Apps, AI Builder,
            Dataverse, Power BI, and MCP connect end-to-end.
          </p>
        </motion.div>

        <div className="space-y-6">
          {/* Full-Width 5-Column Blueprint Selector Bar with layoutId Sliding Indicator */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3.5">
            {ARCHITECTURE_BLUEPRINTS.map((bp) => {
              const isSelected = bp.id === active.id;
              const bpTheme =
                BLUEPRINT_THEMES[bp.id] ?? BLUEPRINT_THEMES['lilly-ai-platform'];

              return (
                <button
                  key={bp.id}
                  type="button"
                  onClick={() => setActiveId(bp.id)}
                  className={`group relative w-full text-left rounded-2xl p-4 sm:p-5 transition-all cursor-pointer border overflow-hidden ${
                    isSelected
                      ? `${bpTheme.selectorActiveBorder} shadow-[0_14px_34px_rgba(15,23,42,0.08)]`
                      : 'bg-white border-slate-200/90 hover:border-slate-300 hover:bg-slate-50/70 shadow-xs'
                  }`}
                >
                  {/* Animated sliding active card backdrop */}
                  {isSelected && (
                    <motion.div
                      layoutId="blueprintActiveCard"
                      transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                      className={`absolute inset-0 bg-gradient-to-r ${bpTheme.selectorActiveBg}`}
                    />
                  )}

                  {/* Animated sliding top accent indicator bar */}
                  {isSelected && (
                    <motion.div
                      layoutId="blueprintActiveBar"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className={`absolute top-0 left-4 right-4 h-1 rounded-b-full bg-gradient-to-r ${bpTheme.selectorBarGradient}`}
                    />
                  )}

                  <div className="relative z-10 pt-1">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span
                        className={`text-[11px] font-mono font-semibold uppercase tracking-wider truncate ${
                          isSelected ? bpTheme.clientText : 'text-slate-500'
                        }`}
                      >
                        {bp.client}
                      </span>
                      {isSelected && (
                        <span
                          className={`text-[10px] font-mono font-semibold px-2.5 py-0.5 rounded-full border shrink-0 ${bpTheme.badgeBg} ${bpTheme.badgeText} ${bpTheme.badgeBorder}`}
                        >
                          Active
                        </span>
                      )}
                    </div>
                    <div className="font-display font-bold text-base text-slate-950 leading-snug">
                      {bp.title}
                    </div>
                    <div className="text-xs text-slate-500 mt-1">{bp.category}</div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Full-Width Animated Blueprint Stage with Cross-Fading Pastel Blobs */}
          <div className="w-full relative">
            {/* Cross-fading layered pastel mesh blobs behind Explorer panel */}
            <AnimatePresence mode="sync">
              <motion.div
                key={`blobs-${active.id}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.55 }}
                className="pointer-events-none absolute -inset-6 z-0"
                aria-hidden="true"
              >
                <div
                  className={`absolute -top-6 -right-6 w-64 h-64 rounded-full blur-3xl ${theme.pastelBlobA}`}
                />
                <div
                  className={`absolute -bottom-8 -left-6 w-64 h-64 rounded-full blur-3xl ${theme.pastelBlobB}`}
                />
              </motion.div>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={
                  shouldReduceMotion ? false : { opacity: 0, y: 12, scale: 0.99 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={
                  shouldReduceMotion ? undefined : { opacity: 0, y: -10, scale: 0.99 }
                }
                transition={{ duration: 0.28, ease: 'easeOut' }}
                onMouseMove={handleStageMouseMove}
                onMouseLeave={() =>
                  setStageMouse((prev) => ({ ...prev, active: false }))
                }
                className={`relative z-10 rounded-3xl p-6 sm:p-8 bg-gradient-to-br ${theme.cardSurface} border ${theme.cardBorder} shadow-[0_20px_60px_rgba(15,23,42,0.08)] overflow-hidden`}
              >
                {/* Soft Cursor-Following Pastel Spotlight */}
                <div
                  className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                  style={{
                    opacity: stageMouse.active ? 1 : 0,
                    background: `radial-gradient(520px circle at ${stageMouse.x}% ${stageMouse.y}%, ${theme.spotlightRgba}, transparent 68%)`,
                  }}
                />

                <div className="relative z-10 space-y-6">
                  {/* Top Metadata + Title + Summary */}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-white/95 text-slate-800 border border-slate-200 shadow-2xs">
                        <Layers className={`w-3.5 h-3.5 ${theme.iconColor}`} />
                        {active.category}
                      </span>
                      <span className={`text-xs font-mono font-semibold ${theme.clientText}`}>
                        {active.client}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 mb-3">
                      {active.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                      {active.summary}
                    </p>
                  </div>

                  {/* Real Animated SVG Bezier Architecture Diagram */}
                  <BlueprintTopologyDiagram
                    blueprint={active}
                    theme={theme}
                    topology={topology}
                  />

                  {/* Bento Row: Key Capabilities + Stylized Product Deliverable Mini-Mockup */}
                  <div className="grid sm:grid-cols-12 gap-5 items-stretch">
                    <div className="sm:col-span-7 flex flex-col justify-center space-y-2.5">
                      <div className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                        <ShieldCheck className={`w-4 h-4 ${theme.iconColor}`} />
                        Key Architecture Capabilities
                      </div>
                      {active.capabilities.map((cap) => (
                        <div
                          key={cap}
                          className="flex items-start gap-2.5 text-sm text-slate-700"
                        >
                          <Sparkles className={`w-4 h-4 shrink-0 mt-0.5 ${theme.iconColor}`} />
                          <span>{cap}</span>
                        </div>
                      ))}
                    </div>

                    <div className="sm:col-span-5">
                      <BlueprintMiniMockup blueprintId={active.id} />
                    </div>
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="pt-4 border-t border-slate-200/80 flex flex-wrap gap-2">
                    {active.stack.map((tech) => (
                      <span
                        key={tech}
                        className={`px-3 py-1 rounded-lg text-xs font-mono font-medium border shadow-2xs bg-white ${theme.pillText} ${theme.pillBorder}`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
