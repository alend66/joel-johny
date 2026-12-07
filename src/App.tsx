import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StatementSection } from './components/StatementSection';
import { CraftSection } from './components/CraftSection';
import { WorkSection } from './components/WorkSection';
import { StackSection } from './components/StackSection';
import { AboutContactSection } from './components/AboutContactSection';
import { CreativeResumeModal } from './components/CreativeResumeModal';
import { DevTerminalModal } from './components/DevTerminalModal';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#050508] text-white">
      <Navbar onOpenResume={() => setResumeOpen(true)} />
      <main>
        <HeroSection onOpenResume={() => setResumeOpen(true)} />
        <StatementSection />
        <CraftSection />
        <WorkSection onOpenResume={() => setResumeOpen(true)} />
        <StackSection />
        <AboutContactSection
          onOpenResume={() => setResumeOpen(true)}
          onOpenTerminal={() => setTerminalOpen(true)}
        />
      </main>

      <CreativeResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <DevTerminalModal
        open={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onOpenResume={() => setResumeOpen(true)}
      />
    </div>
  );
}
