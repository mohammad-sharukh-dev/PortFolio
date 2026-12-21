import { Sparkles } from 'lucide-react';

const RIBBON_ITEMS = [
  { label: 'Power Apps (Canvas & Model-Driven)', color: 'text-fuchsia-700' },
  { label: 'Power Fx Formulas', color: 'text-purple-700' },
  { label: 'Power Automate & AI Builder', color: 'text-cyan-700' },
  { label: 'Power BI • DAX & RLS', color: 'text-amber-700' },
  { label: 'Dataverse & BPFs', color: 'text-emerald-700' },
  { label: 'Azure DevOps CI/CD', color: 'text-sky-700' },
  { label: 'MCP (Model Context Protocol)', color: 'text-rose-700' },
  { label: 'Custom Connectors & REST APIs', color: 'text-indigo-700' },
  { label: 'SharePoint Online & SPFx', color: 'text-teal-700' },
];

export function CompetencyMarquee() {
  const doubled = [...RIBBON_ITEMS, ...RIBBON_ITEMS];

  return (
    <div className="relative py-4 border-y border-slate-200/90 bg-white/90 backdrop-blur-md overflow-hidden">
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-[#f8fafc] to-transparent" />
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-[#f8fafc] to-transparent" />

      <div className="animate-marquee items-center gap-8">
        {doubled.map((item, idx) => (
          <div key={idx} className="flex items-center gap-3 whitespace-nowrap">
            <Sparkles className="w-3.5 h-3.5 text-slate-400" />
            <span className={`font-mono text-xs sm:text-sm font-semibold tracking-wide ${item.color}`}>
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
