import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Copy,
  Database,
  Layers,
  MapPin,
  ShieldCheck,
  Sparkles,
  Workflow,
  BarChart3,
  Cpu,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const PIPELINE_NODES = [
  {
    id: 'apps',
    title: 'Power Apps',
    subtitle: 'Canvas & Model-Driven • Power Fx',
    detail: 'Role-based responsive UIs, collections, validations & seamless enterprise CRUD.',
    icon: Layers,
    color: 'from-fuchsia-600 to-purple-600',
    glow: 'shadow-fuchsia-500/25',
    badge: 'UI Layer',
  },
  {
    id: 'ai',
    title: 'AI Builder + MCP',
    subtitle: 'Intelligent Workflows & Connectors',
    detail: 'Smart automation enrichment, Custom Connectors, REST APIs & Model Context Protocol.',
    icon: Cpu,
    color: 'from-violet-600 to-indigo-600',
    glow: 'shadow-violet-500/25',
    badge: 'Intelligence',
  },
  {
    id: 'automate',
    title: 'Power Automate',
    subtitle: 'Approvals & Exception Handling',
    detail: 'Multi-stage routing, automated notifications, conditional logic & resilient error scopes.',
    icon: Workflow,
    color: 'from-cyan-500 to-blue-600',
    glow: 'shadow-cyan-500/25',
    badge: 'Orchestration',
  },
  {
    id: 'dataverse',
    title: 'Dataverse & ALM',
    subtitle: 'Security Roles • Azure DevOps CI/CD',
    detail: 'Relational tables, BPFs, business rules & automated Dev → Test → Prod pipelines.',
    icon: Database,
    color: 'from-emerald-500 to-teal-600',
    glow: 'shadow-emerald-500/25',
    badge: 'Data & ALM',
  },
  {
    id: 'bi',
    title: 'Power BI',
    subtitle: 'Complex DAX • Row-Level Security',
    detail: 'Interactive executive dashboards with automated refresh & strict RLS governance.',
    icon: BarChart3,
    color: 'from-amber-500 to-orange-500',
    glow: 'shadow-amber-500/25',
    badge: 'Analytics',
  },
];

interface HeroProps {
  onCopyEmail: () => void;
  emailCopied: boolean;
}

export function Hero({ onCopyEmail, emailCopied }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [activeNode, setActiveNode] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 50, y: 35 });

  useEffect(() => {
    const roleTimer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.headlineRoles.length);
    }, 2800);
    return () => clearInterval(roleTimer);
  }, []);

  useEffect(() => {
    const nodeTimer = setInterval(() => {
      setActiveNode((prev) => (prev + 1) % PIPELINE_NODES.length);
    }, 3400);
    return () => clearInterval(nodeTimer);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  const currentNode = PIPELINE_NODES[activeNode];

  return (
    <section
      id="overview"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen pt-28 pb-20 px-4 sm:px-6 overflow-hidden flex items-center bg-gradient-to-b from-white via-[#f8fafc] to-[#f1f5f9]/70"
    >
      {/* Dynamic Interactive Light Prism Spotlight */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(680px circle at ${mousePos.x}% ${mousePos.y}%, rgba(217, 70, 239, 0.10), rgba(6, 182, 212, 0.08) 42%, transparent 72%)`,
        }}
      />

      {/* Ambient Kinetic Pastel Orbs */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-fuchsia-300/35 blur-[110px] animate-float-slow" />
      <div className="pointer-events-none absolute top-1/3 -right-24 w-[460px] h-[460px] rounded-full bg-cyan-300/35 blur-[120px] animate-float-reverse" />
      <div className="pointer-events-none absolute -bottom-32 left-1/3 w-[380px] h-[380px] rounded-full bg-amber-200/40 blur-[110px] animate-float-slow" />

      <div className="relative z-10 max-w-6xl mx-auto w-full">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            {/* Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/90 border border-slate-200 shadow-sm backdrop-blur-md text-xs font-medium text-slate-700"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span className="font-semibold text-slate-900">System Engineer @ TCS</span>
              <span className="text-slate-300">•</span>
              <span className="inline-flex items-center gap-1 text-cyan-700 font-medium">
                <MapPin className="w-3 h-3" />
                Noida, India
              </span>
            </motion.div>

            {/* Name & Kinetic Role */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="space-y-3"
            >
              <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.22em] text-fuchsia-700 font-semibold">
                Enterprise Low-Code &amp; Automation Portfolio
              </p>
              <h1 className="font-display text-4xl sm:text-6xl xl:text-[64px] font-extrabold leading-[1.03] tracking-tight text-slate-950">
                Mohammad{' '}
                <span className="bg-gradient-to-r from-fuchsia-600 via-cyan-600 to-amber-500 bg-clip-text text-transparent animate-gradient-text">
                  Sharukh
                </span>
              </h1>

              {/* Rotating Role Ticker */}
              <div className="h-9 sm:h-10 flex items-center overflow-hidden">
                <span className="text-slate-500 mr-2.5 text-base sm:text-xl font-medium">
                  Building as
                </span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={PROFILE.headlineRoles[roleIndex]}
                    initial={{ y: 18, opacity: 0, filter: 'blur(4px)' }}
                    animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                    exit={{ y: -18, opacity: 0, filter: 'blur(4px)' }}
                    transition={{ duration: 0.35 }}
                    className="text-base sm:text-xl font-bold bg-gradient-to-r from-violet-700 via-fuchsia-600 to-cyan-600 bg-clip-text text-transparent"
                  >
                    {PROFILE.headlineRoles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Summary */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="text-slate-600 text-base sm:text-[17px] leading-relaxed max-w-2xl"
            >
              <strong className="text-slate-950 font-semibold">5 years</strong> of experience
              architecting enterprise-grade{' '}
              <span className="text-fuchsia-700 font-semibold">Power Apps</span>,{' '}
              <span className="text-cyan-700 font-semibold">Power Automate</span>, and{' '}
              <span className="text-amber-700 font-semibold">Power BI</span> solutions for global
              organizations—backed by secure{' '}
              <span className="text-emerald-700 font-semibold">Dataverse</span> modeling,{' '}
              <span className="text-violet-700 font-semibold">AI Builder</span>,{' '}
              <span className="text-sky-700 font-semibold">MCP &amp; REST APIs</span>, and{' '}
              <span className="text-slate-900 font-semibold">Azure DevOps CI/CD</span>.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <a
                href="#blueprints"
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-fuchsia-600 via-violet-600 to-cyan-600 shadow-[0_12px_30px_rgba(192,38,211,0.28)] hover:shadow-[0_16px_36px_rgba(8,145,178,0.32)] hover:scale-[1.02] transition-all"
              >
                Explore Solution Blueprints
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <button
                onClick={onCopyEmail}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm text-slate-800 bg-white hover:bg-slate-50 border border-slate-200 shadow-sm transition-all cursor-pointer"
              >
                {emailCopied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span className="text-emerald-700">Email Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-cyan-600" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>
            </motion.div>

            {/* Enterprise Client Impact Strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="pt-4 border-t border-slate-200/80"
            >
              <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-slate-500 mb-3">
                Enterprise Delivery Track Record
              </div>
              <div className="flex flex-wrap items-center gap-3">
                {[
                  { name: 'Eli Lilly and Company', tag: 'Pharma • TCS', dot: 'bg-fuchsia-500' },
                  { name: 'Becton, Dickinson (BD)', tag: 'MedTech • TCS', dot: 'bg-cyan-500' },
                  { name: 'National Health Service (NHS)', tag: 'UK Healthcare • Sopra Steria', dot: 'bg-amber-500' },
                ].map((client) => (
                  <div
                    key={client.name}
                    className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white/90 border border-slate-200/90 shadow-xs hover:border-slate-300 transition-colors"
                  >
                    <span className={`w-2.5 h-2.5 rounded-full ${client.dot}`} />
                    <div>
                      <div className="text-xs font-semibold text-slate-900">{client.name}</div>
                      <div className="text-[10px] text-slate-500 font-mono">{client.tag}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Interactive Live Architecture Engine Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl p-[1.5px] bg-gradient-to-br from-fuchsia-500/50 via-cyan-500/45 to-amber-400/55 shadow-[0_24px_70px_rgba(15,23,42,0.10)]">
              <div className="rounded-[22px] bg-white/95 backdrop-blur-2xl p-5 sm:p-6">
                {/* Card Header */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-200/80">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-gradient-to-br from-fuchsia-50 to-cyan-50 border border-slate-200">
                      <Sparkles className="w-4 h-4 text-fuchsia-600" />
                    </div>
                    <div>
                      <div className="text-xs font-mono text-cyan-700 font-semibold uppercase tracking-wider">
                        Live Stack Matrix
                      </div>
                      <div className="text-sm font-bold text-slate-900">
                        Interactive Architecture Flow
                      </div>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">
                    <ShieldCheck className="w-3 h-3" />
                    ALM Ready
                  </span>
                </div>

                {/* Interactive Pipeline Nodes */}
                <div className="mt-4 space-y-2.5">
                  {PIPELINE_NODES.map((node, index) => {
                    const Icon = node.icon;
                    const isActive = index === activeNode;
                    return (
                      <button
                        key={node.id}
                        onClick={() => setActiveNode(index)}
                        className={`w-full text-left relative rounded-2xl p-3.5 transition-all cursor-pointer border ${
                          isActive
                            ? 'bg-gradient-to-r from-fuchsia-50/70 via-white to-cyan-50/70 border-cyan-400/60 shadow-md shadow-cyan-500/10'
                            : 'bg-slate-50/70 border-slate-200/70 hover:bg-slate-100/70'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div
                              className={`w-10 h-10 rounded-xl bg-gradient-to-br ${node.color} flex items-center justify-center shadow-md ${node.glow} shrink-0`}
                            >
                              <Icon className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-semibold text-sm text-slate-900">
                                  {node.title}
                                </span>
                                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-200/70 text-slate-700">
                                  {node.badge}
                                </span>
                              </div>
                              <div className="text-xs text-slate-500 mt-0.5">{node.subtitle}</div>
                            </div>
                          </div>

                          {/* Animated pulse indicator */}
                          <div
                            className={`w-2.5 h-2.5 rounded-full transition-all ${
                              isActive
                                ? 'bg-cyan-500 scale-110 shadow-[0_0_10px_rgba(6,182,212,0.7)]'
                                : 'bg-slate-300'
                            }`}
                          />
                        </div>

                        {isActive && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            className="mt-2.5 pt-2.5 border-t border-slate-200/80 text-xs text-slate-700 leading-relaxed"
                          >
                            {node.detail}
                          </motion.div>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Bottom Quick Metrics */}
                <div className="mt-4 pt-4 border-t border-slate-200/80 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-xl bg-fuchsia-50/70 p-2.5 border border-fuchsia-200/60">
                    <div className="font-display text-lg font-extrabold bg-gradient-to-r from-fuchsia-600 to-purple-600 bg-clip-text text-transparent">
                      5+ Yrs
                    </div>
                    <div className="text-[10px] font-mono text-slate-600">Experience</div>
                  </div>
                  <div className="rounded-xl bg-cyan-50/70 p-2.5 border border-cyan-200/60">
                    <div className="font-display text-lg font-extrabold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                      SDLC → L3
                    </div>
                    <div className="text-[10px] font-mono text-slate-600">Full Delivery</div>
                  </div>
                  <div className="rounded-xl bg-amber-50/70 p-2.5 border border-amber-200/60">
                    <div className="font-display text-lg font-extrabold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                      {currentNode.badge}
                    </div>
                    <div className="text-[10px] font-mono text-slate-600">Active Focus</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
