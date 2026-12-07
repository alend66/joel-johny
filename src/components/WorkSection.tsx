import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  GraduationCap,
  Layers,
  ShoppingBag,
  Sparkles,
  Utensils,
} from 'lucide-react';
import { WORK_PROJECTS, type WorkProject } from '../data/joelData';
import craftWebImg from '../assets/craft-web.jpg';
import craftAiImg from '../assets/craft-ai.jpg';
import craftSystemsImg from '../assets/craft-systems.jpg';

function ThriftStoreMockup() {
  return (
    <div className="relative w-full py-2 sm:py-0 sm:h-[350px] flex items-center justify-center select-none">
      <div className="absolute w-72 h-72 rounded-full bg-indigo-500/18 blur-3xl pointer-events-none" />

      {/* Left tilted glass panel: DFD & Schema */}
      <div className="hidden sm:flex flex-col w-[152px] h-[260px] rounded-[24px] bg-[#0d1119] border border-white/12 p-3 -rotate-6 translate-x-6 translate-y-4 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between text-[9px] font-mono-tech text-white/45 mb-2">
          <span>DFD // DB</span>
          <span className="text-emerald-400">SQLITE</span>
        </div>
        <div className="relative flex-1 rounded-xl bg-gradient-to-br from-[#162033] to-[#0a0f18] border border-indigo-400/25 p-2.5 flex flex-col justify-between overflow-hidden">
          <div className="relative w-full h-24 rounded-lg border border-dashed border-indigo-400/80 bg-indigo-400/10 flex flex-col justify-between p-1.5">
            <span className="text-[8px] font-mono-tech bg-indigo-400 text-black font-bold px-1.5 py-0.5 rounded w-fit">
              SCHEMA · 3NF
            </span>
            <Database className="w-6 h-6 text-indigo-300/85 self-center" />
            <span className="text-[8px] font-mono-tech text-indigo-200 text-right">TABLES OK</span>
          </div>
          <div className="space-y-1.5 mt-2">
            <div className="h-2 w-4/5 rounded bg-white/15" />
            <div className="h-2 w-3/5 rounded bg-indigo-400/35" />
          </div>
        </div>
      </div>

      {/* Center flagship console: Thrift Store Marketplace */}
      <div className="relative z-10 flex flex-col w-full max-w-[265px] sm:w-[242px] min-h-[298px] h-auto sm:h-[328px] rounded-[26px] sm:rounded-[28px] bg-[#10131c] border border-white/18 p-4 shadow-[0_30px_70px_rgba(0,0,0,0.85)] overflow-hidden">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-[9px] font-mono-tech uppercase tracking-widest text-indigo-400">
              Django Web App
            </p>
            <p className="text-xs font-semibold text-white">Thrift Store Portal</p>
          </div>
          <div className="w-8 h-8 rounded-full border-2 border-indigo-400/80 flex items-center justify-center text-indigo-300">
            <ShoppingBag className="w-3.5 h-3.5" />
          </div>
        </div>

        <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-3 mb-3">
          <div className="flex items-baseline justify-between">
            <span className="text-[10px] font-mono-tech text-white/45 uppercase">Marketplace</span>
            <span className="text-[9px] font-mono-tech text-emerald-400">BUY &amp; SELL</span>
          </div>
          <div className="font-display text-2xl text-white tracking-wide mt-1">
            PRE-LOVED
          </div>
          <div className="mt-2 h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
            <div className="h-full w-5/6 rounded-full bg-gradient-to-r from-indigo-400 to-cyan-400" />
          </div>
        </div>

        <div className="space-y-2 flex-1">
          {[
            { name: 'User Registration', tag: 'AUTH', tone: 'text-cyan-400' },
            { name: 'Product Search', tag: 'INDEXED', tone: 'text-emerald-400' },
            { name: 'Admin Controls', tag: 'MANAGED', tone: 'text-amber-300' },
          ].map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between px-2.5 py-1.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-[10px]"
            >
              <span className="text-white/85 truncate max-w-[125px]">{item.name}</span>
              <span className={`font-mono-tech font-semibold ${item.tone}`}>{item.tag}</span>
            </div>
          ))}
        </div>

        <div className="mt-2.5 pt-2 border-t border-white/10 flex items-center justify-between text-[9px] font-mono-tech text-white/50">
          <span>PYTHON · DJANGO</span>
          <span className="text-indigo-300">SHIPPED →</span>
        </div>
      </div>

      {/* Right tilted glass panel */}
      <div className="hidden sm:flex flex-col w-[152px] h-[260px] rounded-[24px] bg-[#0d1119] border border-white/12 p-3 rotate-6 -translate-x-6 translate-y-4 shadow-2xl">
        <p className="text-[9px] font-mono-tech text-white/45 mb-2">CATALOG // UI</p>
        <div className="rounded-xl bg-white/[0.04] border border-white/10 p-2.5 mb-2.5">
          <p className="text-[9px] text-white/50">Product CRUD</p>
          <p className="text-[10px] font-mono-tech text-emerald-400 mt-0.5">VERIFIED ✓</p>
        </div>
        <div className="space-y-2 flex-1">
          <div className="p-2 rounded-lg bg-indigo-500/15 border border-indigo-400/25">
            <p className="text-[8px] font-mono-tech text-indigo-300">WORKFLOWS</p>
            <p className="text-[11px] font-bold text-white mt-0.5">DFD Modeled</p>
          </div>
          <div className="p-2 rounded-lg bg-white/[0.03] border border-white/8">
            <p className="text-[8px] font-mono-tech text-white/45">FRONTEND</p>
            <p className="text-[10px] font-semibold text-white/85 mt-0.5">HTML5 &amp; CSS3</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function StayDineMockup() {
  return (
    <div className="relative w-full py-4 sm:py-0 sm:h-[350px] flex flex-col justify-center px-1 sm:px-6 select-none">
      <div className="absolute right-8 top-8 w-72 h-72 rounded-full bg-cyan-500/18 blur-3xl pointer-events-none" />

      <div className="relative z-10 mb-5 sm:mb-7">
        <div className="font-display text-white text-4xl sm:text-6xl tracking-wide leading-none">
          STAY<span className="text-[#38bdf8]">&amp;</span>DINE
        </div>
        <p className="font-mono-tech text-[9.5px] sm:text-[10px] tracking-[0.18em] sm:tracking-[0.22em] text-white/45 uppercase mt-2">
          PREFERENCE-BASED ROOM BOOKING &amp; FOOD DELIVERY
        </p>
      </div>

      {/* 3-Zone Hospitality Workflow Diagram */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 mb-4">
        {[
          { zone: '01 BROWSE', title: 'HOTELS & ROOMS', sub: 'ROOMS · FACILITIES', color: '#ff521b' },
          { zone: '02 BOOK', title: 'ACCOMMODATION', sub: 'USER PREFERENCES', color: '#38bdf8' },
          { zone: '03 DINE', title: 'FOOD DELIVERY', sub: 'MENUS · ORDERS', color: '#34d399' },
        ].map((node) => (
          <div
            key={node.zone}
            className="rounded-2xl bg-[#101320] border border-white/12 p-3 sm:p-3.5 flex sm:flex-col items-center sm:items-stretch justify-between gap-2"
          >
            <div className="flex items-center justify-between gap-2 sm:mb-3">
              <span
                className="font-mono-tech text-[9px] font-bold tracking-[0.18em]"
                style={{ color: node.color }}
              >
                {node.zone}
              </span>
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: node.color, boxShadow: `0 0 10px ${node.color}` }}
              />
            </div>
            <div className="text-right sm:text-left">
              <p className="text-xs font-bold text-white leading-tight">{node.title}</p>
              <p className="font-mono-tech text-[8.5px] text-white/45 mt-0.5 sm:mt-1">{node.sub}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="relative z-10 rounded-xl bg-white/[0.03] border border-white/10 px-2.5 sm:px-4 py-2.5 sm:py-3 flex flex-wrap sm:flex-nowrap items-center justify-center sm:justify-between gap-x-2 gap-y-1 font-mono-tech text-[8.5px] sm:text-[10px] tracking-[0.06em] sm:tracking-[0.16em] text-white/60">
        <span className="inline-flex items-center gap-1 text-[#ff7849] whitespace-nowrap">
          <Code2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" /> DJANGO
        </span>
        <span className="text-white/25">→</span>
        <span className="inline-flex items-center gap-1 text-cyan-300 whitespace-nowrap">
          <Database className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" /> MYSQL
        </span>
        <span className="text-white/25">→</span>
        <span className="inline-flex items-center gap-1 text-emerald-300 whitespace-nowrap">
          <Utensils className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" /> HOTEL PORTAL
        </span>
      </div>
    </div>
  );
}

function EmergingTechLabsMockup() {
  return (
    <div className="relative w-full py-2 sm:py-0 sm:h-[350px] flex items-center justify-center select-none">
      <div className="absolute w-72 h-72 rounded-full bg-cyan-500/16 blur-3xl pointer-events-none" />

      <div className="hidden sm:flex flex-col w-[155px] h-[255px] rounded-[24px] bg-[#0e121a] border border-white/12 p-3.5 -rotate-6 translate-x-6 translate-y-3 shadow-2xl">
        <div className="flex items-center gap-1.5 text-[9px] font-mono-tech text-cyan-400 mb-2">
          <Cpu className="w-3.5 h-3.5" />
          <span>ICT ACADEMY</span>
        </div>
        <div className="relative flex-1 rounded-xl bg-black/45 border border-cyan-500/20 flex items-center justify-center">
          <div className="w-24 h-24 rounded-full border border-cyan-500/25 flex items-center justify-center">
            <div className="w-14 h-14 rounded-full border border-cyan-400/45 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_16px_#22d3ee]" />
            </div>
          </div>
          <span className="absolute bottom-2 text-[9px] font-mono-tech text-white/70">
            ADV. PYTHON
          </span>
        </div>
      </div>

      <div className="relative z-10 flex flex-col w-full max-w-[265px] sm:w-[245px] min-h-[295px] h-auto sm:h-[325px] rounded-[26px] sm:rounded-[28px] bg-[#10131b] border border-white/18 p-4 shadow-[0_30px_70px_rgba(0,0,0,0.85)] overflow-hidden">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-[9px] font-mono-tech uppercase tracking-widest text-cyan-400">
              Verified Track
            </p>
            <p className="text-xs font-semibold text-white">05 Certifications</p>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 font-mono-tech text-[9px] font-bold">
            ACTIVE
          </span>
        </div>

        <div className="space-y-2.5 flex-1">
          {[
            { item: 'Advanced Python', tag: 'ICT', desc: 'Internship Programme' },
            { item: 'Cyber Security', tag: 'SEC', desc: 'Tecnova Development' },
            { item: 'Blockchain & Crypto', tag: 'WEB3', desc: 'Technova Tech' },
          ].map((row) => (
            <div
              key={row.item}
              className="p-2.5 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-between"
            >
              <div>
                <p className="text-[11px] font-semibold text-white">{row.item}</p>
                <p className="text-[9px] font-mono-tech text-white/45 mt-0.5">{row.desc}</p>
              </div>
              <span className="px-2 py-1 rounded-lg bg-white/8 text-[8px] font-mono-tech text-cyan-300">
                {row.tag}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-3 p-2.5 rounded-2xl bg-cyan-500/12 border border-cyan-500/30">
          <p className="text-[8px] font-mono-tech text-cyan-300 mb-1">COMMUNICATION &amp; SKILLS</p>
          <p className="text-[10px] text-white/90">
            Cambridge Business English B1 · Employability
          </p>
        </div>
      </div>

      <div className="hidden sm:flex flex-col w-[155px] h-[255px] rounded-[24px] bg-[#0e121a] border border-white/12 p-3.5 rotate-6 -translate-x-6 translate-y-3 shadow-2xl">
        <p className="text-[9px] font-mono-tech text-white/45 mb-2">STRENGTHS</p>
        <div className="space-y-2 flex-1">
          <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10">
            <p className="text-[9px] font-mono-tech text-emerald-400">ANALYTICAL</p>
            <p className="text-[10px] text-white/80 mt-1">Problem Solving</p>
          </div>
          <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10">
            <p className="text-[9px] font-mono-tech text-cyan-400">AGILE MIND</p>
            <p className="text-[10px] text-white/80 mt-1">Quick Learning</p>
          </div>
          <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10">
            <p className="text-[9px] font-mono-tech text-indigo-400">COLLABORATION</p>
            <p className="text-[10px] text-white/80 mt-1">Teamwork &amp; Adapt</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function EditorialTriptychMockup() {
  return (
    <div className="relative w-full py-2 sm:py-0 sm:h-[360px] flex flex-col items-center justify-center select-none">
      <div className="relative flex items-center justify-center w-full h-[196px] sm:h-[275px]">
        <div className="absolute w-64 h-64 rounded-full bg-orange-500/15 blur-3xl pointer-events-none" />

        <div className="w-[82px] sm:w-[152px] h-[126px] sm:h-[212px] rounded-2xl overflow-hidden border border-white/12 -rotate-6 translate-x-4 sm:translate-x-7 shadow-2xl opacity-85">
          <img
            src={craftWebImg}
            alt="Joel Johny Full-Stack Web Engineering"
            className="w-full h-full object-cover object-top"
          />
        </div>

        <div className="relative z-10 w-[126px] sm:w-[192px] h-[176px] sm:h-[258px] rounded-2xl overflow-hidden border border-cyan-400/35 shadow-[0_28px_70px_rgba(0,0,0,0.9)]">
          <img
            src={craftAiImg}
            alt="Joel Johny AI and Emerging Technologies"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-x-0 bottom-0 p-2 sm:p-3 bg-gradient-to-t from-black/90 via-black/45 to-transparent">
            <span className="inline-flex items-center gap-1 text-[8px] sm:text-[9px] font-mono-tech text-cyan-300 uppercase tracking-wider whitespace-nowrap">
              <Sparkles className="w-2.5 h-2.5 sm:w-3 sm:h-3 shrink-0" /> MCA · B.Sc. CS
            </span>
          </div>
        </div>

        <div className="w-[82px] sm:w-[152px] h-[126px] sm:h-[212px] rounded-2xl overflow-hidden border border-white/12 rotate-6 -translate-x-4 sm:-translate-x-7 shadow-2xl opacity-85">
          <img
            src={craftSystemsImg}
            alt="Joel Johny Database and Systems Design"
            className="w-full h-full object-cover object-top"
          />
        </div>
      </div>

      <div className="mt-4 w-full max-w-[430px] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div className="px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-[#ff521b]/30 flex items-center gap-2.5">
          <GraduationCap className="w-4 h-4 text-[#ff521b] shrink-0" />
          <div className="min-w-0">
            <p className="text-[11px] font-bold text-white truncate">MCA — CCSIT Thrissur</p>
            <p className="text-[9px] font-mono-tech text-white/55 truncate">
              Dr. John Matthai Centre · 2025–Present
            </p>
          </div>
        </div>
        <div className="px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 flex items-center gap-2.5">
          <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
          <div className="min-w-0">
            <p className="text-[11px] font-bold text-white truncate">B.Sc. Computer Science</p>
            <p className="text-[9px] font-mono-tech text-white/55 truncate">
              Sahrdaya College · 2022–2025
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

interface StackingWorkCardProps {
  project: WorkProject;
  index: number;
  total: number;
  onOpenResume: () => void;
}

function StackingWorkCard({ project, index, total, onOpenResume }: StackingWorkCardProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 768);
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start 12%', 'end 12%'],
  });

  const isLast = index === total - 1;
  const scale = useTransform(scrollYProgress, [0, 1], [1, isLast ? 1 : 0.93]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, isLast ? 1 : 0.42]);

  const renderMockup = (type: WorkProject['mockupType']) => {
    switch (type) {
      case 'thrift':
        return <ThriftStoreMockup />;
      case 'staydine':
        return <StayDineMockup />;
      case 'labs':
        return <EmergingTechLabsMockup />;
      default:
        return <EditorialTriptychMockup />;
    }
  };

  return (
    <div
      ref={wrapperRef}
      className="md:sticky"
      style={{
        top: isDesktop ? `${84 + index * 14}px` : undefined,
        zIndex: 10 + index,
      }}
    >
      <motion.article
        style={isDesktop ? { scale, opacity, transformOrigin: 'top center' } : undefined}
        className="group relative rounded-[24px] sm:rounded-[28px] bg-[#0b0c12] border border-white/[0.11] hover:border-white/22 p-5 sm:p-10 lg:p-12 overflow-hidden shadow-[0_-18px_60px_rgba(0,0,0,0.85)] transition-colors duration-500"
      >
        <div
          className="absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl opacity-12 group-hover:opacity-22 transition-opacity duration-500 pointer-events-none"
          style={{ backgroundColor: project.accent }}
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-7 lg:gap-8">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p
                className="font-mono-tech text-xs font-bold tracking-[0.2em] mb-3"
                style={{ color: project.accent }}
              >
                {project.number}
              </p>
              <p className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.16em] sm:tracking-[0.2em] uppercase text-white/45 mb-2.5">
                {project.category}
              </p>
              <h3 className="font-display text-white uppercase text-[clamp(1.85rem,8.2vw,3.7rem)] sm:text-5xl xl:text-[3.7rem] leading-[0.98] sm:leading-[0.96] tracking-[0.01em] mb-4 break-words">
                {project.title}
              </h3>
              <p className="text-sm sm:text-[15px] text-white/62 leading-relaxed max-w-xl mb-6 sm:mb-7">
                {project.description}
              </p>
            </div>

            <div className="border-t border-white/10 pt-5 space-y-4 sm:space-y-3.5">
              <div className="flex flex-col sm:grid sm:grid-cols-12 sm:items-baseline gap-1 sm:gap-2">
                <span className="sm:col-span-3 font-mono-tech text-[10px] tracking-[0.18em] uppercase text-white/40">
                  ROLE
                </span>
                <span className="sm:col-span-9 text-xs sm:text-sm font-medium text-white/90">
                  {project.role}
                </span>
              </div>

              <div className="flex flex-col sm:grid sm:grid-cols-12 sm:items-start gap-2">
                <span className="sm:col-span-3 font-mono-tech text-[10px] tracking-[0.18em] uppercase text-white/40 sm:pt-1">
                  STACK
                </span>
                <div className="sm:col-span-9 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded bg-white/[0.04] border border-white/10 font-mono-tech text-[10px] tracking-[0.12em] text-white/75 uppercase"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                {project.linkUrl === '#resume' ? (
                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-semibold tracking-[0.16em] uppercase pb-1 border-b transition-all hover:gap-2.5 cursor-pointer"
                    style={{
                      color: project.accent,
                      borderColor: `${project.accent}66`,
                    }}
                  >
                    {project.linkLabel}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <a
                    href={project.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-semibold tracking-[0.16em] uppercase pb-1 border-b transition-all hover:gap-2.5"
                    style={{
                      color: project.accent,
                      borderColor: `${project.accent}66`,
                    }}
                  >
                    {project.linkLabel}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex items-center justify-center">
            {renderMockup(project.mockupType)}
          </div>
        </div>
      </motion.article>
    </div>
  );
}

interface WorkSectionProps {
  onOpenResume: () => void;
}

export function WorkSection({ onOpenResume }: WorkSectionProps) {
  return (
    <section
      id="work"
      className="relative w-full bg-[#050508] py-20 sm:py-32 px-5 sm:px-10 lg:px-14 border-t border-white/[0.06]"
    >
      <div className="max-w-[1380px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7 }}
          className="mb-12 sm:mb-16"
        >
          <p className="font-mono-tech text-[11px] tracking-[0.22em] text-white/45 uppercase mb-4 flex items-center gap-2">
            <Layers className="w-3.5 h-3.5 text-[#ff521b]" />
            <span>(03) SELECTED WORK</span>
          </p>
          <h2 className="font-display uppercase text-[clamp(2.55rem,10.8vw,7.5rem)] leading-[1.02] sm:leading-[0.92] tracking-[0.01em] select-none">
            <span className="text-white">DESIGNED, CODED, </span>
            <span className="text-outline-white">SHIPPED.</span>
          </h2>
        </motion.div>

        <div className="flex flex-col gap-7 sm:gap-14 pb-10">
          {WORK_PROJECTS.map((project, idx) => (
            <StackingWorkCard
              key={project.number}
              project={project}
              index={idx}
              total={WORK_PROJECTS.length}
              onOpenResume={onOpenResume}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
