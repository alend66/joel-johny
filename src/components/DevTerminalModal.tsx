import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Terminal, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION_TIMELINE,
  INTERESTS,
  JOEL_PROFILE,
  SPOKEN_LANGUAGES,
  STACK_TOOLBOXES,
  STRENGTHS,
  WORK_PROJECTS,
} from '../data/joelData';

interface DevTerminalModalProps {
  open: boolean;
  onClose: () => void;
  onOpenResume: () => void;
}

interface LogLine {
  id: number;
  cmd?: string;
  lines: string[];
  tone?: 'normal' | 'accent' | 'error';
}

const INITIAL_LOGS: LogLine[] = [
  {
    id: 1,
    lines: [
      'JOEL-DEV-CLI v2.6 — Software Developer Interactive Console',
      'Commands: help, whoami, skills, projects, certs, education, strengths, contact, resume, clear',
    ],
    tone: 'accent',
  },
];

const QUICK_CMDS = [
  'whoami',
  'skills',
  'projects',
  'certs',
  'education',
  'strengths',
  'contact',
  'resume',
];

export function DevTerminalModal({ open, onClose, onOpenResume }: DevTerminalModalProps) {
  const [logs, setLogs] = useState<LogLine[]>(INITIAL_LOGS);
  const [input, setInput] = useState('');

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setLogs(INITIAL_LOGS);
      return;
    }

    if (cmd === 'resume') {
      onClose();
      onOpenResume();
      return;
    }

    let output: string[] = [];
    let tone: LogLine['tone'] = 'normal';

    switch (cmd) {
      case 'help':
        output = [
          '  whoami      -> Profile & Academic Summary',
          '  skills      -> Languages, Frameworks, Databases & CS Core',
          '  projects    -> Thrift Store & Stay & Dine Django Web Apps',
          '  certs       -> ICT Academy, Tecnova, Technova, Cambridge B1',
          '  education   -> MCA (CCSIT), B.Sc. CS (Sahrdaya), St. Thomas H.S.S.',
          '  strengths   -> Core Strengths, Interests & Spoken Languages',
          '  contact     -> Email, Phone, GitHub, LinkedIn & Thrissur location',
          '  resume      -> Open Photo-Integrated A4 Creative Resume',
          '  clear       -> Clear console',
        ];
        break;
      case 'whoami':
        output = [
          `NAME     : ${JOEL_PROFILE.fullName}`,
          `ROLE     : ${JOEL_PROFILE.currentRole}`,
          `LOCATION : ${JOEL_PROFILE.location}`,
          `SUMMARY  : ${JOEL_PROFILE.resumeSummary}`,
        ];
        break;
      case 'skills':
        output = STACK_TOOLBOXES.map((g) => `[${g.label}] -> ${g.items.join(', ')}`);
        break;
      case 'projects':
        output = WORK_PROJECTS.slice(0, 2).map((p) => `${p.number}. ${p.title}\n   ${p.description}`);
        break;
      case 'certs':
        output = CERTIFICATIONS.map((c) => `✓ ${c.title} — ${c.issuer} (${c.year})`);
        break;
      case 'education':
        output = EDUCATION_TIMELINE.map(
          (e) => `• ${e.period} | ${e.degree} — ${e.institution}, ${e.location}`
        );
        break;
      case 'strengths':
        output = [
          `STRENGTHS : ${STRENGTHS.join(' · ')}`,
          `INTERESTS : ${INTERESTS.join(' · ')}`,
          `LANGUAGES : ${SPOKEN_LANGUAGES.join(' · ')}`,
        ];
        break;
      case 'contact':
        output = [
          `Email    : ${JOEL_PROFILE.email}`,
          `Phone    : ${JOEL_PROFILE.phoneFormatted}`,
          `GitHub   : ${JOEL_PROFILE.github}`,
          `LinkedIn : ${JOEL_PROFILE.linkedin}`,
          `Location : ${JOEL_PROFILE.location}`,
        ];
        break;
      default:
        output = [`Unknown command: "${raw}". Type "help" or click a quick command chip.`];
        tone = 'error';
    }

    setLogs((prev) => [...prev, { id: Date.now(), cmd: raw, lines: output, tone }]);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4"
          style={{
            paddingTop: 'max(0.75rem, env(safe-area-inset-top, 0px))',
            paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom, 0px))',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="w-full max-w-[740px] max-h-[88dvh] flex flex-col rounded-2xl bg-[#090a12] border border-cyan-400/30 overflow-hidden font-mono-tech shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-white/10 flex items-center justify-between bg-white/[0.03]">
              <div className="flex items-center gap-2.5 text-xs">
                <Terminal className="w-4 h-4 text-[#ff521b]" />
                <span className="text-white">joel@dev-console:~$</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close developer console"
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 inline-flex items-center justify-center cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="px-5 py-2.5 border-b border-white/[0.06] flex flex-wrap gap-2">
              {QUICK_CMDS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => runCommand(q)}
                  className="text-[11px] px-2.5 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/30 hover:bg-cyan-400/20 text-cyan-200 cursor-pointer transition"
                >
                  $ {q}
                </button>
              ))}
            </div>

            <div className="p-4 sm:p-5 flex-1 min-h-[220px] max-h-[340px] overflow-y-auto text-xs leading-relaxed space-y-3.5">
              {logs.map((entry) => (
                <div key={entry.id}>
                  {entry.cmd && (
                    <div className="text-[#ff7849] mb-1">
                      joel@dev:~$ <span className="text-white">{entry.cmd}</span>
                    </div>
                  )}
                  {entry.lines.map((line, i) => (
                    <div
                      key={i}
                      className={`whitespace-pre-wrap ${
                        entry.tone === 'error'
                          ? 'text-rose-400'
                          : entry.tone === 'accent'
                            ? 'text-emerald-300'
                            : 'text-white/80'
                      }`}
                    >
                      {line}
                    </div>
                  ))}
                </div>
              ))}
            </div>

            <form
              onSubmit={handleSubmit}
              className="px-5 py-3 border-t border-white/10 flex items-center gap-2.5 bg-white/[0.02]"
            >
              <span className="text-emerald-400 text-xs">$</span>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a command (whoami, skills, projects, certs, resume)..."
                className="flex-1 bg-transparent outline-none text-base sm:text-xs text-white placeholder:text-white/35"
              />
              <button
                type="submit"
                className="px-4 py-1.5 rounded-full bg-[#ff521b] hover:bg-white text-white hover:text-black text-[11px] font-bold uppercase cursor-pointer transition"
              >
                Run
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
