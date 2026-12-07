import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Code2, Download, Moon, Printer, Sun, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION_TIMELINE,
  JOEL_PROFILE,
  SPOKEN_LANGUAGES,
  STRENGTHS,
} from '../data/joelData';
import studioPortrait from '../assets/hero-normal.jpg';

interface CreativeResumeModalProps {
  open: boolean;
  onClose: () => void;
}

const RESUME_SKILLS = [
  {
    title: 'Languages & Framework',
    badge: 'WEB & CODE',
    items: ['Python', 'Java', 'SQL', 'HTML', 'CSS', 'Django'],
  },
  {
    title: 'Databases & Tools',
    badge: 'PLATFORMS',
    items: ['MySQL', 'SQLite', 'Git', 'GitHub', 'VS Code', 'MS Office'],
  },
  {
    title: 'Core Concepts',
    badge: 'CS THEORY',
    items: ['OOP', 'DBMS', 'Data Structures', 'Software Engineering', 'DFD & DB Design'],
  },
  {
    title: 'Strengths & Languages',
    badge: 'PROFILE',
    items: [...STRENGTHS, ...SPOKEN_LANGUAGES],
  },
];

export function CreativeResumeModal({ open, onClose }: CreativeResumeModalProps) {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] bg-black/84 backdrop-blur-md flex flex-col items-center justify-start px-3 sm:px-6 overflow-y-auto"
          style={{
            paddingTop: 'max(0.75rem, calc(env(safe-area-inset-top, 0px) + 0.5rem))',
            paddingBottom: 'max(5.5rem, calc(env(safe-area-inset-bottom, 0px) + 5rem))',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          {/* Floating Action Bar */}
          <div
            className="no-print sticky top-0 z-20 w-full max-w-[820px] mb-3 px-3.5 sm:px-4 py-2.5 rounded-2xl bg-[#0e1019]/96 border border-white/15 backdrop-blur-xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-mono-tech text-[10.5px] sm:text-[11px] tracking-[0.12em] uppercase text-white">
                <Code2 className="w-4 h-4 text-[#ff521b] shrink-0" />
                <span className="truncate">A4 1-PAGE PHOTO RESUME</span>
              </div>

              <div className="flex sm:hidden items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setDarkMode((v) => !v)}
                  aria-label="Toggle Light/Dark Resume Theme"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center cursor-pointer"
                >
                  {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:flex sm:items-center gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => setDarkMode((v) => !v)}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-white/10 hover:bg-white/18 text-white cursor-pointer transition"
              >
                {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                <span>{darkMode ? 'A4 Paper' : 'Dark'}</span>
              </button>

              <a
                href={JOEL_PROFILE.resumePdfPath}
                download="Joel_Johny_Resume.pdf"
                className="h-[36px] sm:h-auto inline-flex items-center justify-center gap-1.5 px-3 sm:px-3.5 sm:py-1.5 rounded-full bg-white text-black hover:bg-cyan-400 font-mono-tech text-[10px] sm:text-[11px] font-bold tracking-[0.08em] uppercase whitespace-nowrap transition"
              >
                <Download className="w-3.5 h-3.5 shrink-0" />
                <span>Download PDF</span>
              </a>

              <button
                type="button"
                onClick={() => window.print()}
                className="h-[36px] sm:h-auto inline-flex items-center justify-center gap-1.5 px-3 sm:px-3.5 sm:py-1.5 rounded-full bg-[#ff521b] hover:bg-[#ff6a3c] text-white font-mono-tech text-[10px] sm:text-[11px] font-bold tracking-[0.08em] uppercase whitespace-nowrap cursor-pointer transition"
              >
                <Printer className="w-3.5 h-3.5 shrink-0" />
                <span>Print A4</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close resume"
                className="hidden sm:inline-flex w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white items-center justify-center cursor-pointer transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* EXACT A4 PROPORTION SHEET (210mm x 297mm) */}
          <motion.div
            className={`printable-resume w-full max-w-[794px] sm:min-h-[1122px] flex flex-col rounded-xl sm:rounded-2xl border overflow-hidden shadow-[0_36px_90px_rgba(0,0,0,0.85)] transition-colors duration-300 ${
              darkMode
                ? 'bg-[#0b0d17] text-[#f5f6fa] border-white/15'
                : 'bg-white text-[#161822] border-black/10'
            }`}
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.28 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* EXECUTIVE DARK HEADER WITH STUDIO PHOTO */}
            <header
              className="px-6 sm:px-10 py-5 sm:py-6 flex flex-col sm:flex-row items-center gap-5 text-white shrink-0"
              style={{
                background: 'linear-gradient(125deg, #0b0d17 0%, #111526 62%, #1a1219 100%)',
                borderBottom: '3px solid transparent',
                borderImage: 'linear-gradient(90deg, #ff521b 0%, #f59e0b 45%, #38bdf8 100%) 1',
              }}
            >
              <div className="w-[92px] h-[110px] rounded-xl p-[3px] bg-gradient-to-br from-[#ff521b] via-[#f59e0b] to-[#38bdf8] shrink-0 shadow-xl">
                <img
                  src={studioPortrait}
                  alt="Joel Johny — Studio Portrait"
                  className="w-full h-full object-cover object-[50%_14%] rounded-[9px] bg-white"
                />
              </div>

              <div className="flex-1 min-w-0 text-center sm:text-left">
                <div className="flex flex-wrap items-center justify-center sm:justify-between gap-2 mb-1">
                  <h2 className="text-2xl sm:text-[27px] font-extrabold tracking-[0.04em] leading-none text-white">
                    JOEL JOHNY
                  </h2>
                  <span className="font-mono-tech text-[10px] font-bold tracking-[0.12em] uppercase px-2.5 py-1 rounded-full bg-[#ff521b]/20 border border-[#ff7849]/65 text-[#ffb89e]">
                    MCA · B.Sc. CS
                  </span>
                </div>

                <p className="text-[10.5px] sm:text-[11.5px] font-semibold tracking-[0.1em] uppercase text-[#38bdf8] mb-2.5">
                  Software Developer &nbsp;•&nbsp; Python &amp; Django &nbsp;•&nbsp; AI/ML &amp; Web Tech
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-1 gap-x-5 text-[10.5px] text-[#e4e7f2]">
                  <div className="inline-flex items-center justify-center sm:justify-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff6b3d] shrink-0" />
                    <span>Thrissur, Kerala, India</span>
                  </div>
                  <a
                    href={`mailto:${JOEL_PROFILE.email}`}
                    className="inline-flex items-center justify-center sm:justify-start gap-2 hover:underline"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff6b3d] shrink-0" />
                    <span>{JOEL_PROFILE.email}</span>
                  </a>
                  <a
                    href={`tel:+91${JOEL_PROFILE.phone}`}
                    className="inline-flex items-center justify-center sm:justify-start gap-2 hover:underline"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff6b3d] shrink-0" />
                    <span>{JOEL_PROFILE.phoneFormatted}</span>
                  </a>
                  <a
                    href={JOEL_PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center sm:justify-start gap-2 hover:underline"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff6b3d] shrink-0" />
                    <span>{JOEL_PROFILE.githubDisplay}</span>
                  </a>
                  <a
                    href={JOEL_PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="sm:col-span-2 inline-flex items-center justify-center sm:justify-start gap-2 hover:underline"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8] shrink-0" />
                    <span>{JOEL_PROFILE.linkedinDisplay}</span>
                  </a>
                </div>
              </div>
            </header>

            {/* MAIN A4 BODY */}
            <div className="flex-1 px-6 sm:px-10 py-4 sm:py-5 flex flex-col justify-between gap-3.5">
              {/* 01 / PROFILE */}
              <section>
                <div className="flex items-center gap-3 mb-1.5">
                  <h3 className="font-mono-tech text-[10.5px] font-bold tracking-[0.15em] uppercase text-[#ea4600] whitespace-nowrap">
                    01 / Profile
                  </h3>
                  <div
                    className={`h-px flex-1 ${
                      darkMode ? 'bg-white/15' : 'bg-gradient-to-r from-[#ea4600]/35 to-black/10'
                    }`}
                  />
                </div>
                <p
                  className={`text-[11.5px] leading-[1.48] ${
                    darkMode ? 'text-white/80' : 'text-[#2d3142]'
                  }`}
                >
                  {JOEL_PROFILE.resumeSummary}
                </p>
              </section>

              {/* 02 / TECHNICAL SKILLS */}
              <section>
                <div className="flex items-center gap-3 mb-1.5">
                  <h3 className="font-mono-tech text-[10.5px] font-bold tracking-[0.15em] uppercase text-[#ea4600] whitespace-nowrap">
                    02 / Technical Skills
                  </h3>
                  <div
                    className={`h-px flex-1 ${
                      darkMode ? 'bg-white/15' : 'bg-gradient-to-r from-[#ea4600]/35 to-black/10'
                    }`}
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {RESUME_SKILLS.map((group) => (
                    <div
                      key={group.title}
                      className={`px-3 py-2 rounded-lg border ${
                        darkMode
                          ? 'bg-white/[0.03] border-white/10'
                          : 'bg-[#f8f9fc] border-[#e4e7f0]'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10.5px] font-bold mb-1">
                        <span>{group.title}</span>
                        <span
                          className={`font-mono-tech text-[8.5px] font-semibold ${
                            darkMode ? 'text-white/40' : 'text-[#7a8096]'
                          }`}
                        >
                          {group.badge}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {group.items.map((item) => (
                          <span
                            key={item}
                            className={`text-[9.5px] font-medium px-1.5 py-0.5 rounded border ${
                              darkMode
                                ? 'bg-white/[0.05] border-white/12 text-white/85'
                                : 'bg-white border-[#d7dce9] text-[#262a3b]'
                            }`}
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* 03 / PROJECTS */}
              <section>
                <div className="flex items-center gap-3 mb-1.5">
                  <h3 className="font-mono-tech text-[10.5px] font-bold tracking-[0.15em] uppercase text-[#ea4600] whitespace-nowrap">
                    03 / Projects
                  </h3>
                  <div
                    className={`h-px flex-1 ${
                      darkMode ? 'bg-white/15' : 'bg-gradient-to-r from-[#ea4600]/35 to-black/10'
                    }`}
                  />
                </div>

                <div className="space-y-2">
                  <div
                    className={`px-3.5 py-2.5 rounded-lg border border-l-[3px] border-l-[#ea4600] ${
                      darkMode ? 'bg-white/[0.03] border-white/10' : 'bg-[#fbfbfd] border-[#e4e7f0]'
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                      <span className="text-[11.5px] font-bold">Thrift Store – Web Application</span>
                      <span
                        className={`font-mono-tech text-[9px] font-semibold ${
                          darkMode ? 'text-white/50' : 'text-[#636980]'
                        }`}
                      >
                        Python · Django · HTML · CSS · SQLite
                      </span>
                    </div>
                    <ul
                      className={`space-y-0.5 text-[10.8px] leading-[1.42] ${
                        darkMode ? 'text-white/75' : 'text-[#303447]'
                      }`}
                    >
                      <li className="pl-3 relative">
                        <span className="absolute left-0 text-[#ea4600] font-bold">▸</span>
                        Developed a web-based platform for buying and selling second-hand products.
                      </li>
                      <li className="pl-3 relative">
                        <span className="absolute left-0 text-[#ea4600] font-bold">▸</span>
                        Implemented user registration, product management, product search, and
                        administrative functions.
                      </li>
                      <li className="pl-3 relative">
                        <span className="absolute left-0 text-[#ea4600] font-bold">▸</span>
                        Designed database tables and system workflows using database design and DFD
                        concepts.
                      </li>
                    </ul>
                  </div>

                  <div
                    className={`px-3.5 py-2.5 rounded-lg border border-l-[3px] border-l-[#0284c7] ${
                      darkMode ? 'bg-white/[0.03] border-white/10' : 'bg-[#fbfbfd] border-[#e4e7f0]'
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                      <span className="text-[11.5px] font-bold">Stay &amp; Dine – Web Application</span>
                      <span
                        className={`font-mono-tech text-[9px] font-semibold ${
                          darkMode ? 'text-white/50' : 'text-[#636980]'
                        }`}
                      >
                        Python · Django · MySQL
                      </span>
                    </div>
                    <ul
                      className={`space-y-0.5 text-[10.8px] leading-[1.42] ${
                        darkMode ? 'text-white/75' : 'text-[#303447]'
                      }`}
                    >
                      <li className="pl-3 relative">
                        <span className="absolute left-0 text-[#0284c7] font-bold">▸</span>
                        Developed a web application for hotel room booking and food delivery based on
                        user preferences.
                      </li>
                      <li className="pl-3 relative">
                        <span className="absolute left-0 text-[#0284c7] font-bold">▸</span>
                        Enabled users to browse hotels, view available rooms and facilities, book
                        accommodations, and order food.
                      </li>
                      <li className="pl-3 relative">
                        <span className="absolute left-0 text-[#0284c7] font-bold">▸</span>
                        Provided hotel management features for displaying rooms, facilities, and food
                        services.
                      </li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* 04 / CERTIFICATIONS & 05 / EDUCATION */}
              <section className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <div className="flex items-center gap-3 mb-1.5">
                    <h3 className="font-mono-tech text-[10.5px] font-bold tracking-[0.15em] uppercase text-[#ea4600] whitespace-nowrap">
                      04 / Certifications
                    </h3>
                    <div
                      className={`h-px flex-1 ${
                        darkMode ? 'bg-white/15' : 'bg-gradient-to-r from-[#ea4600]/35 to-black/10'
                      }`}
                    />
                  </div>
                  <div className="space-y-1.5">
                    {CERTIFICATIONS.map((c) => (
                      <div
                        key={c.title}
                        className={`px-3 py-1.5 rounded-lg border ${
                          darkMode
                            ? 'bg-white/[0.03] border-white/10'
                            : 'bg-[#f8f9fc] border-[#e4e7f0]'
                        }`}
                      >
                        <div className="text-[10.5px] font-bold leading-snug">{c.title}</div>
                        <div
                          className={`text-[9.5px] flex items-center justify-between gap-2 ${
                            darkMode ? 'text-white/60' : 'text-[#555b72]'
                          }`}
                        >
                          <span className="truncate">{c.issuer}</span>
                          <span className="font-mono-tech font-bold text-[#ea4600] uppercase shrink-0">
                            {c.year}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-3 mb-1.5">
                    <h3 className="font-mono-tech text-[10.5px] font-bold tracking-[0.15em] uppercase text-[#ea4600] whitespace-nowrap">
                      05 / Education
                    </h3>
                    <div
                      className={`h-px flex-1 ${
                        darkMode ? 'bg-white/15' : 'bg-gradient-to-r from-[#ea4600]/35 to-black/10'
                      }`}
                    />
                  </div>
                  <div className="space-y-2">
                    {EDUCATION_TIMELINE.map((e) => (
                      <div
                        key={e.degree}
                        className={`px-3 py-2 rounded-lg border ${
                          darkMode
                            ? 'bg-white/[0.03] border-white/10'
                            : 'bg-[#f8f9fc] border-[#e4e7f0]'
                        }`}
                      >
                        <div className="text-[10.8px] font-bold leading-snug">{e.degree}</div>
                        <div
                          className={`text-[9.8px] mt-0.5 flex items-center justify-between gap-2 ${
                            darkMode ? 'text-white/60' : 'text-[#555b72]'
                          }`}
                        >
                          <span className="truncate">{e.institution}</span>
                          <span className="font-mono-tech font-bold text-[#ea4600] shrink-0">
                            {e.period}
                          </span>
                        </div>
                        <div
                          className={`text-[9px] font-mono-tech mt-0.5 ${
                            darkMode ? 'text-white/40' : 'text-[#7a8096]'
                          }`}
                        >
                          {e.location}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            </div>

            {/* FOOTER STRIP */}
            <footer
              className={`px-6 sm:px-10 py-2.5 border-t flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[9px] tracking-[0.09em] uppercase shrink-0 ${
                darkMode
                  ? 'bg-white/[0.03] border-white/10 text-white/45'
                  : 'bg-[#f4f6fa] border-[#e2e6f0] text-[#6b7188]'
              }`}
            >
              <span>Joel Johny · MCA Student &amp; Software Developer</span>
              <span>Thrissur, Kerala · Python · Django · AI/ML</span>
            </footer>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
