import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { PROFILE } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CompetencyMarquee } from './components/CompetencyMarquee';
import { SkillsBento } from './components/SkillsBento';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { ArchitectureExplorer } from './components/ArchitectureExplorer';
import { ContactSection } from './components/ContactSection';
import { ResumeModal } from './components/ResumeModal';

export function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const handleCopy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(label);
      setToastMsg(`Copied ${label}: ${text}`);
      setTimeout(() => {
        setCopiedField(null);
        setToastMsg(null);
      }, 2500);
    } catch {
      setToastMsg(text);
      setTimeout(() => setToastMsg(null), 2500);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 bg-grid-pattern relative selection:bg-fuchsia-500/20">
      <Navbar onOpenResume={() => setResumeOpen(true)} />

      <main>
        <Hero
          onCopyEmail={() => handleCopy(PROFILE.email, 'email')}
          emailCopied={copiedField === 'email'}
        />
        <CompetencyMarquee />
        <SkillsBento />
        <ExperienceTimeline />
        <ArchitectureExplorer />
        <ContactSection onCopy={handleCopy} copiedField={copiedField} />
      </main>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      {/* Floating Copy Toast */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-white/95 border border-emerald-300 shadow-xl text-sm text-emerald-800 font-medium backdrop-blur-xl"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
