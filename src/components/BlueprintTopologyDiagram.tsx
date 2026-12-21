import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowDown, Info } from 'lucide-react';
import type { ArchitectureBlueprint } from '../data/portfolioData';
import type { BlueprintThemeConfig, BlueprintTopologyConfig } from './blueprintThemes';

interface BlueprintTopologyDiagramProps {
  blueprint: ArchitectureBlueprint;
  theme: BlueprintThemeConfig;
  topology: BlueprintTopologyConfig;
}

function buildCubicPath(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  curveOffset = 0
): string {
  const dx = x2 - x1;
  const dy = y2 - y1;
  // Horizontal-dominant vs vertical-dominant control points for smooth Stripe/Linear curves
  if (Math.abs(dx) >= Math.abs(dy)) {
    const cx1 = x1 + dx * 0.48;
    const cy1 = y1 + curveOffset;
    const cx2 = x1 + dx * 0.52;
    const cy2 = y2 + curveOffset;
    return `M ${x1} ${y1} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${x2} ${y2}`;
  }
  const cx1 = x1 + curveOffset;
  const cy1 = y1 + dy * 0.48;
  const cx2 = x2 + curveOffset;
  const cy2 = y1 + dy * 0.52;
  return `M ${x1} ${y1} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${x2} ${y2}`;
}

export function BlueprintTopologyDiagram({
  blueprint,
  theme,
  topology,
}: BlueprintTopologyDiagramProps) {
  const [selectedNodeIdx, setSelectedNodeIdx] = useState<number>(0);
  const [hoveredNodeIdx, setHoveredNodeIdx] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const activeNodeIdx = hoveredNodeIdx ?? selectedNodeIdx;
  const activeNode = blueprint.nodes[activeNodeIdx] ?? blueprint.nodes[0];
  const activePos = topology.positions[activeNodeIdx] ?? topology.positions[0];

  const gradId = `beam-grad-${blueprint.id}`;
  const glowId = `beam-glow-${blueprint.id}`;

  return (
    <div className="rounded-2xl bg-white/95 border border-slate-200/90 p-4 sm:p-5 shadow-xs">
      {/* Diagram Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-500 mb-3">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-slate-700 tracking-wide">
            LIVE ARCHITECTURE DATA FLOW
          </span>
          <span className="hidden sm:inline text-slate-400">
            • Hover or click any node
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Streaming
        </span>
      </div>

      {/* Desktop 2D SVG + HTML Topology Canvas */}
      <div className="hidden md:block relative w-full h-[320px] lg:h-[370px] rounded-xl bg-slate-50/75 border border-slate-200/70 overflow-hidden">
        {/* Subtle blueprint dot matrix */}
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage: 'radial-gradient(rgba(148, 163, 184, 0.35) 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
        />

        {/* Synchronized Inline SVG Layer */}
        <svg
          viewBox="0 0 800 320"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 w-full h-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={theme.primaryHex} />
              <stop offset="100%" stopColor={theme.secondaryHex} />
            </linearGradient>
            <filter id={glowId} x="-25%" y="-25%" width="150%" height="150%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {topology.edges.map((edge, idx) => {
            const fromPos = topology.positions[edge.from];
            const toPos = topology.positions[edge.to];
            if (!fromPos || !toPos) return null;

            const pathD = buildCubicPath(
              fromPos.svgX,
              fromPos.svgY,
              toPos.svgX,
              toPos.svgY,
              edge.curveOffset ?? 0
            );
            const isConnected =
              edge.from === activeNodeIdx || edge.to === activeNodeIdx;

            return (
              <g key={`${edge.from}-${edge.to}-${idx}`}>
                {/* Base slate-200 track */}
                <path
                  d={pathD}
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth={isConnected ? 3 : 2}
                  strokeLinecap="round"
                  className="transition-all duration-300"
                />

                {/* Animated glowing gradient data-pulse beam */}
                <path
                  d={pathD}
                  fill="none"
                  stroke={`url(#${gradId})`}
                  strokeWidth={isConnected ? 2.75 : 1.75}
                  strokeLinecap="round"
                  strokeDasharray="10 22"
                  opacity={isConnected ? 0.95 : 0.45}
                  filter={isConnected ? `url(#${glowId})` : undefined}
                  className="animate-svg-beam transition-opacity duration-300"
                />

                {/* Luminous traveling data packet */}
                {!shouldReduceMotion && (
                  <circle
                    r={isConnected ? 4.2 : 3}
                    fill={isConnected ? theme.primaryHex : theme.secondaryHex}
                    opacity={isConnected ? 1 : 0.75}
                    filter={`url(#${glowId})`}
                  >
                    <animateMotion
                      dur={`${2.6 + (idx % 3) * 0.55}s`}
                      begin={`${idx * 0.35}s`}
                      repeatCount="indefinite"
                      path={pathD}
                    />
                  </circle>
                )}
              </g>
            );
          })}
        </svg>

        {/* Positioned Interactive HTML Nodes */}
        {blueprint.nodes.map((node, idx) => {
          const pos = topology.positions[idx];
          if (!pos) return null;
          const isActive = idx === activeNodeIdx;

          return (
            <motion.button
              key={node.label}
              type="button"
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9 }}
              animate={{
                opacity: 1,
                scale: isActive ? 1.05 : 1,
              }}
              transition={{ duration: 0.25, delay: shouldReduceMotion ? 0 : idx * 0.05 }}
              whileHover={shouldReduceMotion ? undefined : { scale: 1.06 }}
              onMouseEnter={() => setHoveredNodeIdx(idx)}
              onMouseLeave={() => setHoveredNodeIdx(null)}
              onFocus={() => setSelectedNodeIdx(idx)}
              onClick={() => setSelectedNodeIdx(idx)}
              style={{
                left: `${pos.xPct}%`,
                top: `${pos.yPct}%`,
              }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 w-[180px] lg:w-[225px] xl:w-[250px] text-left rounded-xl p-3 bg-white/95 backdrop-blur-md border transition-all cursor-pointer focus:outline-none ${
                isActive
                  ? `${theme.nodeActiveRing} ring-4 shadow-[0_12px_28px_rgba(15,23,42,0.12)] z-20`
                  : 'border-slate-200/90 shadow-sm hover:border-slate-300 z-10'
              }`}
            >
              <div className="flex items-center justify-between gap-1.5 mb-1">
                <span className="text-[10px] font-mono font-semibold text-slate-400">
                  STAGE 0{idx + 1}
                </span>
                <span
                  className={`w-2 h-2 rounded-full ${
                    isActive ? `${theme.nodeDotBg} animate-pulse` : node.accent
                  }`}
                />
              </div>
              <div className="font-semibold text-xs text-slate-900 truncate">
                {node.label}
              </div>
              <div className="text-[10px] text-slate-500 truncate mt-0.5">
                {node.sublabel}
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Mobile Graceful Vertical Stack Topology */}
      <div className="md:hidden space-y-2">
        {blueprint.nodes.map((node, idx) => {
          const isActive = idx === activeNodeIdx;
          return (
            <div key={node.label} className="flex flex-col items-center">
              <button
                type="button"
                onClick={() => setSelectedNodeIdx(idx)}
                className={`w-full text-left flex items-center gap-3 p-3 rounded-xl bg-slate-50/90 border transition-all cursor-pointer ${
                  isActive
                    ? `${theme.nodeActiveRing} ring-2 bg-white shadow-sm`
                    : 'border-slate-200/80'
                }`}
              >
                <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-white border border-slate-200 shrink-0">
                  <span className={`w-2.5 h-2.5 rounded-full ${node.accent}`} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[10px] font-mono text-slate-500">
                    STAGE 0{idx + 1}
                  </div>
                  <div className="font-semibold text-sm text-slate-900 truncate">
                    {node.label}
                  </div>
                  <div className="text-[11px] text-slate-600 truncate">
                    {node.sublabel}
                  </div>
                </div>
              </button>
              {idx < blueprint.nodes.length - 1 && (
                <div className="py-1 text-slate-400">
                  <ArrowDown className="w-3.5 h-3.5" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Crisp Interactive Node Detail Drawer */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${blueprint.id}-${activeNodeIdx}`}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
          transition={{ duration: 0.18 }}
          className="mt-3.5 rounded-xl bg-slate-50/95 border border-slate-200/80 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="flex items-start gap-2.5 min-w-0">
            <Info className={`w-4 h-4 shrink-0 mt-0.5 ${theme.iconColor}`} />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-xs text-slate-900">
                  Stage 0{activeNodeIdx + 1}: {activeNode?.label}
                </span>
                {activePos?.tag && (
                  <span
                    className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold border ${theme.pillBg} ${theme.pillText} ${theme.pillBorder}`}
                  >
                    {activePos.tag}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                {activePos?.techDetail ?? activeNode?.sublabel}
              </p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
