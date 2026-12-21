import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { FileText, Sparkles, Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenResume: () => void;
}

const NAV_LINKS = [
  { label: 'Overview', href: '#overview' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Blueprints', href: '#blueprints' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onOpenResume }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Top scroll progress spectrum */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] origin-left z-50 bg-gradient-to-r from-fuchsia-600 via-cyan-500 to-amber-500"
      />

      <header className="fixed top-4 inset-x-0 z-40 px-4 sm:px-6 pointer-events-none">
        <div
          className={`max-w-6xl mx-auto pointer-events-auto transition-all duration-300 rounded-2xl border ${
            scrolled
              ? 'bg-white/90 backdrop-blur-xl border-slate-200/90 shadow-[0_12px_36px_rgba(15,23,42,0.08)]'
              : 'bg-white/75 backdrop-blur-md border-slate-200/70 shadow-[0_6px_24px_rgba(15,23,42,0.04)]'
          }`}
        >
          <div className="flex items-center justify-between px-4 sm:px-6 py-3">
            {/* Brand */}
            <a href="#overview" className="flex items-center gap-3 group">
              <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-fuchsia-600 via-violet-600 to-cyan-500 p-[1.5px] shadow-md shadow-fuchsia-500/20 group-hover:shadow-cyan-500/30 transition-shadow">
                <div className="w-full h-full rounded-[10px] bg-white flex items-center justify-center font-display font-extrabold text-sm tracking-wider text-slate-900">
                  MS
                </div>
              </div>
              <div className="hidden sm:block">
                <div className="font-display font-bold text-sm tracking-wide text-slate-900">
                  MOHAMMAD SHARUKH
                </div>
                <div className="text-[11px] font-mono text-cyan-700 font-medium">
                  Power Platform Developer
                </div>
              </div>
            </a>

            {/* Desktop links */}
            <nav className="hidden md:flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="px-3.5 py-1.5 rounded-lg text-sm font-medium text-slate-600 hover:text-slate-950 hover:bg-slate-100/80 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2.5">
              <button
                onClick={onOpenResume}
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200/80 border border-slate-200 transition-all cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-cyan-600" />
                Resume View
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-fuchsia-600 via-violet-600 to-cyan-600 hover:brightness-110 shadow-md shadow-fuchsia-500/25 transition-all"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Let&apos;s Connect
              </a>

              <button
                onClick={() => setMobileOpen((v) => !v)}
                aria-label="Toggle navigation menu"
                className="md:hidden p-2 rounded-lg bg-slate-100 border border-slate-200 text-slate-700"
              >
                {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Mobile Drawer */}
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-slate-200 px-4 py-3 flex flex-col gap-1"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2 rounded-lg text-sm text-slate-700 hover:bg-slate-100"
                >
                  {link.label}
                </a>
              ))}
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
                className="mt-1 flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-cyan-700 bg-cyan-50 border border-cyan-200"
              >
                <FileText className="w-4 h-4" />
                Open Resume Summary
              </button>
            </motion.div>
          )}
        </div>
      </header>
    </>
  );
}
