import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Bot,
  CheckCircle2,
  FileSearch,
  GitBranch,
  Lock,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

interface BlueprintMiniMockupProps {
  blueprintId: string;
}

export function BlueprintMiniMockup({ blueprintId }: BlueprintMiniMockupProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      animate={shouldReduceMotion ? undefined : { y: [0, -4, 0] }}
      transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
      whileHover={shouldReduceMotion ? undefined : { y: -4, scale: 1.015 }}
      className="relative rounded-2xl bg-white/85 backdrop-blur-xl border border-slate-200/90 p-4 shadow-[0_20px_50px_rgba(15,23,42,0.08)] overflow-hidden"
    >
      {/* Subtle top glass highlight */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent" />

      {blueprintId === 'lilly-ai-platform' && <LillyMockup reduceMotion={!!shouldReduceMotion} />}
      {blueprintId === 'nhs-bi-governance' && <NhsMockup reduceMotion={!!shouldReduceMotion} />}
      {blueprintId === 'bd-resilient-flows' && <BdMockup reduceMotion={!!shouldReduceMotion} />}
      {blueprintId === 'mcp-custom-connectors' && <McpMockup reduceMotion={!!shouldReduceMotion} />}
      {blueprintId === 'ai-requirement-analyzer' && (
        <AiRequirementAnalyzerMockup reduceMotion={!!shouldReduceMotion} />
      )}
    </motion.div>
  );
}

function LillyMockup({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 rounded-full bg-fuchsia-500" />
          <span className="text-[11px] font-mono font-semibold text-slate-600">
            CANVAS APP • AI APPROVAL
          </span>
        </div>
        <motion.span
          animate={reduceMotion ? undefined : { scale: [1, 1.06, 1] }}
          transition={{ duration: 2.4, repeat: Infinity }}
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-fuchsia-50 text-fuchsia-700 border border-fuchsia-200"
        >
          <CheckCircle2 className="w-3 h-3 text-fuchsia-600" />
          Approved
        </motion.span>
      </div>

      {/* Stylized Mini Canvas + AI Card */}
      <div className="rounded-xl bg-gradient-to-br from-fuchsia-50/80 via-white to-violet-50/70 border border-fuchsia-200/70 p-3 space-y-2.5 shadow-xs">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-fuchsia-500 to-violet-600 flex items-center justify-center shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-white" />
            </div>
            <div>
              <div className="text-xs font-semibold text-slate-900">AI Builder Triage</div>
              <div className="text-[10px] text-slate-500 font-mono">Power Fx Role View</div>
            </div>
          </div>
          <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md bg-white border border-violet-200 text-violet-700">
            Stage 2/2
          </span>
        </div>

        {/* Approval Progress Bars */}
        <div className="space-y-1.5 pt-1">
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
            <span>Validation &amp; Dataverse Sync</span>
            <span className="text-fuchsia-700 font-semibold">Verified</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-fuchsia-100 overflow-hidden">
            <motion.div
              initial={reduceMotion ? { width: '100%' } : { width: '35%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              className="h-full rounded-full bg-gradient-to-r from-fuchsia-500 to-violet-600"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function NhsMockup({ reduceMotion }: { reduceMotion: boolean }) {
  const bars = [42, 68, 56, 86, 74, 94];
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-mono font-semibold text-slate-600">
          POWER BI • DAX ANALYTICS
        </span>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
          <Lock className="w-2.5 h-2.5" />
          RLS Enforced
        </span>
      </div>

      {/* Mini Power BI Bar + Sparkline SVG */}
      <div className="rounded-xl bg-gradient-to-br from-emerald-50/75 via-white to-teal-50/70 border border-emerald-200/70 p-3 shadow-xs">
        <div className="flex items-end justify-between gap-3">
          <div className="flex items-end gap-1.5 h-16 flex-1 pt-2">
            {bars.map((height, i) => (
              <motion.div
                key={i}
                initial={reduceMotion ? { height: `${height}%` } : { height: '18%' }}
                animate={{ height: `${height}%` }}
                transition={{ duration: 0.7, delay: i * 0.08, ease: 'easeOut' }}
                className="flex-1 rounded-t-md bg-gradient-to-t from-teal-500 to-emerald-400"
              />
            ))}
          </div>

          {/* Sparkline + RLS Shield */}
          <div className="flex flex-col items-end justify-between h-16">
            <div className="p-1.5 rounded-lg bg-emerald-500/10 border border-emerald-300/70 text-emerald-700">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <svg viewBox="0 0 80 24" className="w-16 h-6 overflow-visible" aria-hidden="true">
              <path
                d="M 2 20 C 16 18, 22 9, 36 12 C 48 15, 58 4, 78 3"
                fill="none"
                stroke="#0d9488"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <circle cx="78" cy="3" r="3" fill="#10b981" />
            </svg>
          </div>
        </div>
        <div className="mt-2 pt-2 border-t border-emerald-200/60 flex items-center justify-between text-[10px] font-mono text-slate-600">
          <span>Automated Refresh</span>
          <span className="text-emerald-700 font-semibold">BPF Compliant</span>
        </div>
      </div>
    </div>
  );
}

function BdMockup({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-mono font-semibold text-slate-600">
          AUTOMATE • EXCEPTION SCOPE
        </span>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Retry Succeeded
        </span>
      </div>

      {/* Mini Branching Flow SVG */}
      <div className="rounded-xl bg-gradient-to-br from-cyan-50/75 via-white to-blue-50/70 border border-cyan-200/70 p-3 shadow-xs">
        <svg viewBox="0 0 240 82" className="w-full h-20" aria-hidden="true">
          {/* Connectors */}
          <path
            d="M 38 41 C 68 41, 68 18, 100 18"
            fill="none"
            stroke="#06b6d4"
            strokeWidth="2"
            strokeDasharray="4 4"
            className={reduceMotion ? '' : 'animate-svg-beam'}
          />
          <path
            d="M 38 41 C 68 41, 68 64, 100 64"
            fill="none"
            stroke="#2563eb"
            strokeWidth="2"
            strokeDasharray="4 4"
            className={reduceMotion ? '' : 'animate-svg-beam'}
          />
          <path
            d="M 148 18 C 174 18, 174 41, 202 41"
            fill="none"
            stroke="#06b6d4"
            strokeWidth="2"
          />
          <path
            d="M 148 64 C 174 64, 174 41, 202 41"
            fill="none"
            stroke="#10b981"
            strokeWidth="2"
          />

          {/* Trigger Node */}
          <rect x="6" y="29" width="32" height="24" rx="7" fill="#ffffff" stroke="#06b6d4" strokeWidth="1.5" />
          <circle cx="22" cy="41" r="4" fill="#06b6d4" />

          {/* Branch A */}
          <rect x="100" y="7" width="48" height="22" rx="6" fill="#ffffff" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="124" y="21" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="#0f172a">
            Route
          </text>

          {/* Branch B (Catch) */}
          <rect x="100" y="53" width="48" height="22" rx="6" fill="#ffffff" stroke="#2563eb" strokeWidth="1.5" />
          <text x="124" y="67" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="#1d4ed8">
            Catch
          </text>

          {/* Telemetry End */}
          <rect x="202" y="29" width="32" height="24" rx="7" fill="#ecfdf5" stroke="#10b981" strokeWidth="1.5" />
          <circle cx="218" cy="41" r="4" fill="#10b981" />
        </svg>

        <div className="mt-1 flex items-center justify-between text-[10px] font-mono text-slate-600">
          <span className="inline-flex items-center gap-1">
            <GitBranch className="w-3 h-3 text-cyan-600" />
            Conditional Logic
          </span>
          <span className="inline-flex items-center gap-1 text-blue-700 font-semibold">
            <RefreshCw className="w-3 h-3" />
            Modular Scope
          </span>
        </div>
      </div>
    </div>
  );
}

function McpMockup({ reduceMotion }: { reduceMotion: boolean }) {
  const spokes = [
    { label: 'REST', x: 38, y: 18, color: '#f59e0b' },
    { label: 'Data', x: 202, y: 18, color: '#f43f5e' },
    { label: 'SQL', x: 38, y: 74, color: '#ea580c' },
    { label: 'Agent', x: 202, y: 74, color: '#e11d48' },
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-mono font-semibold text-slate-600">
          MCP • PROTOCOL HUB
        </span>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-amber-50 text-amber-700 border border-amber-200">
          Custom Connectors
        </span>
      </div>

      {/* Hub-and-Spoke Protocol Wheel */}
      <div className="rounded-xl bg-gradient-to-br from-amber-50/75 via-white to-rose-50/70 border border-amber-200/70 p-3 shadow-xs">
        <svg viewBox="0 0 240 92" className="w-full h-22" aria-hidden="true">
          {/* Outer orbital ring */}
          <circle
            cx="120"
            cy="46"
            r="34"
            fill="none"
            stroke="#fde68a"
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />

          {/* Spokes */}
          {spokes.map((s, idx) => (
            <g key={s.label}>
              <line
                x1="120"
                y1="46"
                x2={s.x}
                y2={s.y}
                stroke={s.color}
                strokeWidth="1.6"
                strokeDasharray="5 5"
                opacity="0.7"
                className={reduceMotion ? '' : 'animate-svg-beam'}
              />
              <rect
                x={s.x - 24}
                y={s.y - 10}
                width="48"
                height="20"
                rx="6"
                fill="#ffffff"
                stroke={s.color}
                strokeWidth="1.3"
              />
              <text
                x={s.x}
                y={s.y + 3}
                textAnchor="middle"
                fontSize="8"
                fontFamily="monospace"
                fontWeight="600"
                fill="#0f172a"
              >
                {s.label}
              </text>
              {!reduceMotion && (
                <circle r="2.2" fill={s.color}>
                  <animateMotion
                    dur={`${2.2 + idx * 0.3}s`}
                    repeatCount="indefinite"
                    path={`M 120 46 L ${s.x} ${s.y}`}
                  />
                </circle>
              )}
            </g>
          ))}

          {/* Central MCP Hub */}
          <circle cx="120" cy="46" r="17" fill="#fffbeb" stroke="#f59e0b" strokeWidth="2" />
          <text
            x="120"
            y="49"
            textAnchor="middle"
            fontSize="9"
            fontFamily="monospace"
            fontWeight="700"
            fill="#b45309"
          >
            MCP
          </text>
        </svg>
      </div>
    </div>
  );
}

const ANALYZER_PRESETS = [
  {
    id: 'approval',
    label: 'Approval BRD',
    snippet: '"Need 2-level vendor approval app with Dataverse & alerts..."',
    outputs: ['3 Dataverse Tables', '2 Approval Flows', '4 DevOps Stories'],
    status: 'Synced to DevOps',
  },
  {
    id: 'analytics',
    label: 'BI + RLS Spec',
    snippet: '"Convert compliance Excel sheets into role-secured Power BI..."',
    outputs: ['DAX Star Schema', 'RLS Security Roles', 'Auto Refresh Flow'],
    status: 'Schema Mapped',
  },
];

function AiRequirementAnalyzerMockup({ reduceMotion }: { reduceMotion: boolean }) {
  const [presetIdx, setPresetIdx] = useState(0);
  const preset = ANALYZER_PRESETS[presetIdx];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-slate-600">
          <Bot className="w-3.5 h-3.5 text-indigo-600" />
          AI REQUIREMENT ANALYZER
        </span>
        <div className="flex items-center gap-1">
          {ANALYZER_PRESETS.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPresetIdx(idx)}
              className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold transition-all cursor-pointer border ${
                idx === presetIdx
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-2xs'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Stylized AI Spec Parser Card */}
      <div className="rounded-xl bg-gradient-to-br from-indigo-50/85 via-white to-sky-50/80 border border-indigo-200/80 p-3 space-y-2.5 shadow-xs">
        <div className="flex items-start gap-2 text-[11px] text-slate-600 bg-white/90 border border-indigo-100 rounded-lg px-2.5 py-2 font-mono">
          <FileSearch className="w-3.5 h-3.5 text-sky-600 shrink-0 mt-0.5" />
          <span className="line-clamp-2 leading-snug">{preset.snippet}</span>
        </div>

        {/* Extracted Architecture Chips */}
        <div className="flex flex-wrap gap-1.5">
          {preset.outputs.map((item) => (
            <motion.span
              key={`${preset.id}-${item}`}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              className="px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold bg-indigo-50 text-indigo-800 border border-indigo-200"
            >
              {item}
            </motion.span>
          ))}
        </div>

        {/* Bottom Readiness Meter */}
        <div className="pt-1 flex items-center justify-between gap-2 text-[10px] font-mono">
          <span className="text-slate-500">AI + MCP Spec Clarity</span>
          <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
            {preset.status}
          </span>
        </div>
      </div>
    </div>
  );
}
