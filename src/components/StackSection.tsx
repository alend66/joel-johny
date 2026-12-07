import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CAROUSEL_TECH, STACK_TOOLBOXES } from '../data/joelData';

function DevGlyphIcon({ id, color }: { id: string; color: string }) {
  const common = {
    className: 'w-11 h-11 sm:w-12 sm:h-12',
    viewBox: '0 0 48 48',
    fill: 'none',
    stroke: color,
    strokeWidth: '2.1',
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  switch (id) {
    case 'python':
      return (
        <svg {...common}>
          <path d="M16 14 C16 10 19 8 24 8 C29 8 32 10 32 14 V22 H18 C13 22 10 25 10 30 C10 34 12 37 16 37" fill={`${color}20`} />
          <path d="M32 34 C32 38 29 40 24 40 C19 40 16 38 16 34 V26 H30 C35 26 38 23 38 18 C38 14 36 11 32 11" />
          <circle cx="20.5" cy="13.5" r="1.6" fill={color} />
          <circle cx="27.5" cy="34.5" r="1.6" fill={color} />
        </svg>
      );
    case 'django':
      return (
        <svg {...common}>
          <rect x="9" y="9" width="30" height="30" rx="7" fill={`${color}1c`} />
          <path d="M22 15 V31 C22 33 19.5 34 17 34 C14.5 34 13.5 32.5 13.5 30.5 C13.5 28.5 15 27 17.5 27 H22" strokeWidth="2.3" />
          <path d="M29 19 V31 C29 34 27.5 36 25 36.5" strokeWidth="2.3" />
          <circle cx="29" cy="14.5" r="1.4" fill={color} />
        </svg>
      );
    case 'java':
      return (
        <svg {...common}>
          <path d="M13 22 H31 V30 C31 35 27 38 22 38 C17 38 13 35 13 30 Z" fill={`${color}20`} />
          <path d="M31 24 H35 C37 24 38 25.5 38 27.5 C38 29.5 37 31 35 31 H31" />
          <path d="M18 17 C18 14 21 14 21 11 M25 17 C25 14 28 14 28 11" />
          <line x1="12" y1="41" x2="33" y2="41" />
        </svg>
      );
    case 'sql':
      return (
        <svg {...common}>
          <ellipse cx="24" cy="13" rx="13" ry="5" fill={`${color}22`} />
          <path d="M11 13 V35 C11 37.8 16.8 40 24 40 C31.2 40 37 37.8 37 35 V13" />
          <path d="M11 21 C11 23.8 16.8 26 24 26 C31.2 26 37 23.8 37 21" />
          <path d="M11 28.5 C11 31.3 16.8 33.5 24 33.5 C31.2 33.5 37 31.3 37 28.5" />
        </svg>
      );
    case 'html':
      return (
        <svg {...common}>
          <polygon points="10,9 38,9 35,36 24,40 13,36" fill={`${color}1e`} />
          <path d="M18 20 L14 24 L18 28 M30 20 L34 24 L30 28 M26 17 L22 31" strokeWidth="2.2" />
        </svg>
      );
    case 'css':
      return (
        <svg {...common}>
          <polygon points="10,9 38,9 35,36 24,40 13,36" fill={`${color}1e`} />
          <path d="M16 17 H32 L30.5 24 H18.5 M30.5 24 L29.5 31 L24 33 L18.5 31 L18 28" strokeWidth="2.2" />
        </svg>
      );
    case 'mysql':
      return (
        <svg {...common}>
          <rect x="8" y="11" width="32" height="26" rx="6" fill={`${color}18`} />
          <ellipse cx="24" cy="18" rx="9" ry="3.2" fill={`${color}24`} />
          <path d="M15 18 V30 C15 31.8 19 33 24 33 C29 33 33 31.8 33 30 V18" />
          <path d="M15 24 C15 25.8 19 27 24 27 C29 27 33 25.8 33 24" />
        </svg>
      );
    case 'sqlite':
      return (
        <svg {...common}>
          <path d="M12 10 H31 L37 16 V38 H12 Z" fill={`${color}1e`} />
          <path d="M31 10 V16 H37" />
          <path d="M25 20 L19 28 H25 L23 35 L30 26 H24 Z" fill={`${color}35`} />
        </svg>
      );
    case 'git':
      return (
        <svg {...common}>
          <circle cx="16" cy="14" r="4" fill={`${color}26`} />
          <circle cx="16" cy="34" r="4" fill={`${color}26`} />
          <circle cx="32" cy="22" r="4" fill={`${color}26`} />
          <line x1="16" y1="18" x2="16" y2="30" />
          <path d="M16 28 C16 23 22 22 28 22" />
        </svg>
      );
    case 'github':
      return (
        <svg {...common}>
          <circle cx="24" cy="24" r="16" fill={`${color}18`} />
          <path d="M19 37 V32 C15 33 14 30 14 30 C13 28 12 27.5 12 27.5 C10.8 26.7 12.1 26.7 12.1 26.7 C13.6 26.8 14.4 28.2 14.4 28.2 C15.7 30.4 17.8 29.8 19.2 29.4 C19.3 28.4 19.7 27.7 20.1 27.3 C16.6 26.9 13 25.6 13 19.8 C13 18.1 13.6 16.8 14.6 15.7 C14.4 15.3 13.9 13.7 14.7 11.6 C14.7 11.6 16 11.2 19 13.2 C20.3 12.8 21.6 12.7 23 12.7 C24.4 12.7 25.7 12.8 27 13.2 C30 11.2 31.3 11.6 31.3 11.6 C32.1 13.7 31.6 15.3 31.4 15.7 C32.4 16.8 33 18.1 33 19.8 C33 25.6 29.4 26.9 25.9 27.3 C26.5 27.8 27 28.8 27 30.3 V37" />
        </svg>
      );
    case 'vscode':
      return (
        <svg {...common}>
          <path d="M32 10 L40 14 V34 L32 38 L14 24 Z" fill={`${color}22`} />
          <path d="M32 10 L12 29 L9 26 L20 18 M32 38 L12 19 L9 22 L20 30" />
        </svg>
      );
    case 'oop':
      return (
        <svg {...common}>
          <polygon points="24,8 38,16 38,32 24,40 10,32 10,16" fill={`${color}1e`} />
          <path d="M24 8 V24 M24 24 L38 16 M24 24 L10 16 M24 24 V40" />
        </svg>
      );
    case 'dbms':
      return (
        <svg {...common}>
          <rect x="9" y="10" width="12" height="10" rx="2.5" fill={`${color}24`} />
          <rect x="27" y="10" width="12" height="10" rx="2.5" fill={`${color}18`} />
          <rect x="18" y="29" width="12" height="10" rx="2.5" fill={`${color}24`} />
          <path d="M21 15 H27 M15 20 V24 H24 V29 M33 20 V24 H24" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <circle cx="24" cy="24" r="6" fill={`${color}28`} />
          <circle cx="12" cy="14" r="3" fill={`${color}20`} />
          <circle cx="36" cy="14" r="3" fill={`${color}20`} />
          <circle cx="12" cy="34" r="3" fill={`${color}20`} />
          <circle cx="36" cy="34" r="3" fill={`${color}20`} />
          <path d="M14.5 16 L19.5 20 M33.5 16 L28.5 20 M14.5 32 L19.5 28 M33.5 32 L28.5 28" />
        </svg>
      );
  }
}

export function StackSection() {
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const hoveredCategoryRef = useRef<string | null>(null);

  const physicsRef = useRef({
    pos: 3,
    vel: 0,
    targetPos: null as number | null,
    isDragging: false,
    dragStartX: 0,
    lastPointerX: 0,
    dragMoved: false,
    hoverSteer: 0,
    isHovering: false,
    lastSwipeTs: 0,
  });

  useEffect(() => {
    hoveredCategoryRef.current = hoveredCategory;
  }, [hoveredCategory]);

  const total = CAROUSEL_TECH.length;

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const onWheel = (e: WheelEvent) => {
      const absX = Math.abs(e.deltaX);
      const absY = Math.abs(e.deltaY);
      const horizontalDelta =
        absX > 1.5 && absX >= absY * 0.45
          ? e.deltaX
          : e.shiftKey && absY > 1.5
            ? e.deltaY
            : 0;

      if (horizontalDelta !== 0) {
        e.preventDefault();
        const p = physicsRef.current;
        p.targetPos = null;
        p.lastSwipeTs = performance.now();
        p.vel += horizontalDelta * 0.0022;
        p.vel = Math.max(-0.55, Math.min(0.55, p.vel));
      }
    };

    stage.addEventListener('wheel', onWheel, { passive: false });
    return () => stage.removeEventListener('wheel', onWheel);
  }, []);

  useEffect(() => {
    let animId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(32, now - lastTime) / 16.667;
      lastTime = now;

      const p = physicsRef.current;

      if (p.targetPos !== null) {
        const diff = ((p.targetPos - p.pos + total * 1.5) % total) - total * 0.5;
        if (Math.abs(diff) < 0.004) {
          p.pos = ((p.targetPos % total) + total) % total;
          p.targetPos = null;
        } else {
          p.pos += diff * 0.12 * dt;
        }
        p.vel *= 0.85;
      } else if (!p.isDragging) {
        p.pos += p.vel * dt;
        p.vel *= Math.pow(0.935, dt);

        const recentlySwiped = now - p.lastSwipeTs < 420;
        if (!recentlySwiped) {
          if (p.isHovering) {
            const steer = Math.abs(p.hoverSteer) < 0.16 ? 0.0035 : p.hoverSteer * 0.026;
            p.pos += steer * dt;
          } else {
            p.pos += 0.0075 * dt;
          }
        }
      }

      p.pos = ((p.pos % total) + total) % total;

      const stageW = stageRef.current?.clientWidth || 1200;
      const isCompact = stageW < 640;
      const cardSpacingAngle = isCompact ? 0.5 : 0.33;
      const arcRadius = isCompact ? Math.max(305, stageW * 0.85) : Math.min(720, stageW * 0.56);
      const filterCat = hoveredCategoryRef.current;

      for (let i = 0; i < total; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        let offset = i - p.pos;
        if (offset > total / 2) offset -= total;
        if (offset < -total / 2) offset += total;

        const absOffset = Math.abs(offset);
        const maxVisible = isCompact ? 2.5 : 3.6;

        if (absOffset > maxVisible) {
          el.style.opacity = '0';
          el.style.pointerEvents = 'none';
          el.style.visibility = 'hidden';
          continue;
        }

        el.style.visibility = 'visible';
        el.style.pointerEvents = 'auto';

        const angle = offset * cardSpacingAngle;
        const tx = Math.sin(angle) * arcRadius;
        const tz = (Math.cos(angle) - 1) * (arcRadius * 0.65);
        const rotateY = -angle * (180 / Math.PI) * 0.92;
        const scale = Math.max(0.74, 1.04 - absOffset * 0.085);

        const item = CAROUSEL_TECH[i];
        const dimmed = filterCat && item.category !== filterCat;
        const baseOpacity = Math.max(0, 1 - Math.pow(absOffset / maxVisible, 1.65));
        const finalOpacity = dimmed ? baseOpacity * 0.2 : baseOpacity;

        el.style.transform = `translate3d(${tx.toFixed(1)}px, 0px, ${tz.toFixed(1)}px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = finalOpacity.toFixed(3);
        el.style.zIndex = String(Math.round(50 - absOffset * 10));

        const isCenter = absOffset < 0.42;
        el.style.borderColor = isCenter ? 'rgba(255,255,255,0.26)' : 'rgba(255,255,255,0.09)';
      }

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [total]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const p = physicsRef.current;
    p.isDragging = true;
    p.targetPos = null;
    p.dragStartX = e.clientX;
    p.lastPointerX = e.clientX;
    p.dragMoved = false;
    p.vel = 0;
    if (e.pointerType === 'mouse') {
      e.currentTarget.setPointerCapture?.(e.pointerId);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const p = physicsRef.current;
    if (e.pointerType === 'mouse') {
      const rect = e.currentTarget.getBoundingClientRect();
      const relX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      p.hoverSteer = Math.max(-1, Math.min(1, relX));
      p.isHovering = true;
    }

    if (!p.isDragging) return;
    const dx = e.clientX - p.lastPointerX;
    p.lastPointerX = e.clientX;

    if (Math.abs(e.clientX - p.dragStartX) > 6) p.dragMoved = true;

    const dragDivisor = (stageRef.current?.clientWidth || 1200) < 640 ? 135 : 185;
    const step = -dx / dragDivisor;
    p.pos += step;
    p.vel = step * 0.85;
    p.lastSwipeTs = performance.now();
  };

  const handlePointerUp = () => {
    const p = physicsRef.current;
    p.isDragging = false;
    p.isHovering = false;
    p.hoverSteer = 0;
  };

  const handlePointerLeave = () => {
    const p = physicsRef.current;
    p.isHovering = false;
    p.hoverSteer = 0;
    p.isDragging = false;
  };

  const nudgeStep = (dir: number) => {
    const p = physicsRef.current;
    const base = p.targetPos !== null ? p.targetPos : Math.round(p.pos);
    p.targetPos = (base + dir + total) % total;
  };

  const focusCard = (idx: number) => {
    if (physicsRef.current.dragMoved) return;
    physicsRef.current.targetPos = idx;
  };

  return (
    <section
      id="stack"
      className="relative w-full min-h-screen bg-[#04050c] py-20 sm:py-32 px-5 sm:px-10 lg:px-14 overflow-hidden flex flex-col justify-between border-t border-white/[0.06]"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 65% 60% at 55% 42%, rgba(45, 58, 168, 0.26), transparent 68%), radial-gradient(ellipse 45% 45% at 18% 80%, rgba(18, 72, 110, 0.16), transparent 65%)',
        }}
      />
      <div className="absolute inset-0 noise-overlay opacity-45 pointer-events-none" />

      <div className="relative z-10 max-w-[1380px] mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7 }}
          className="mb-8 sm:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <p className="font-mono-tech text-[11px] tracking-[0.22em] text-white/45 uppercase mb-4">
              (04) STACK
            </p>
            <h2 className="font-display uppercase text-[clamp(2.5rem,10.4vw,7.4rem)] leading-[1.02] sm:leading-[0.92] tracking-[0.01em] select-none">
              <span className="text-white">ONE DEVELOPER, </span>
              <span className="text-outline-white">THREE</span>
              <br />
              <span className="text-outline-white">TOOLBOXES.</span>
            </h2>
          </div>

          <div className="flex items-center justify-between sm:justify-end w-full md:w-auto gap-3 self-start md:self-end">
            <span className="font-mono-tech text-[9.5px] sm:text-[10px] tracking-[0.15em] sm:tracking-[0.18em] uppercase text-white/45">
              <span className="sm:hidden">SWIPE · TAP CARD TO FOCUS</span>
              <span className="hidden sm:inline">SWIPE TRACKPAD · GLIDE · DRAG</span>
            </span>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => nudgeStep(-1)}
                aria-label="Rotate tech carousel left"
                className="w-10 h-10 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/15 flex items-center justify-center text-white transition-all cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => nudgeStep(1)}
                aria-label="Rotate tech carousel right"
                className="w-10 h-10 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/15 flex items-center justify-center text-white transition-all cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Interactive 60-FPS 3D Curved Tech Cylinder Stage */}
        <div
          ref={stageRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerLeave={handlePointerLeave}
          style={{ perspective: '1250px', touchAction: 'pan-y' }}
          className="relative -mx-5 sm:mx-0 w-[calc(100%+2.5rem)] sm:w-full h-[215px] sm:h-[310px] flex items-center justify-center my-2 sm:my-6 select-none cursor-grab active:cursor-grabbing overflow-hidden"
        >
          <div
            style={{ transformStyle: 'preserve-3d' }}
            className="relative w-full h-full flex items-center justify-center"
          >
            {CAROUSEL_TECH.map((item, idx) => (
              <button
                key={item.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => focusCard(idx)}
                style={{
                  willChange: 'transform, opacity',
                  backfaceVisibility: 'hidden',
                }}
                className="absolute w-[130px] sm:w-[186px] h-[158px] sm:h-[212px] rounded-[20px] sm:rounded-[24px] flex flex-col items-center justify-center gap-3 sm:gap-4 border border-white/10 bg-[#0c0e17]/95 backdrop-blur-md shadow-[0_24px_60px_rgba(0,0,0,0.82)] cursor-pointer transition-shadow hover:shadow-[0_26px_70px_rgba(56,189,248,0.16)]"
              >
                <div
                  className="w-[62px] h-[62px] sm:w-[82px] sm:h-[82px] rounded-xl sm:rounded-2xl flex items-center justify-center border"
                  style={{
                    background: `linear-gradient(145deg, ${item.color}36, ${item.color}12)`,
                    borderColor: `${item.color}50`,
                    boxShadow: `0 0 32px ${item.color}2e, inset 0 1px 0 rgba(255,255,255,0.2)`,
                  }}
                >
                  <DevGlyphIcon id={item.id} color={item.color} />
                </div>

                <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.16em] sm:tracking-[0.2em] uppercase text-white/85 font-semibold">
                  {item.name}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Bottom 3-Column Categorized Stack Matrix */}
        <div className="mt-10 pt-8 border-t border-white/[0.08] grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {STACK_TOOLBOXES.map((box) => (
            <div
              key={box.id}
              onMouseEnter={() => setHoveredCategory(box.id)}
              onMouseLeave={() => setHoveredCategory(null)}
              className="group transition-opacity"
            >
              <div className="flex items-center gap-2.5 mb-4">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{
                    backgroundColor: box.dotColor,
                    boxShadow: `0 0 10px ${box.dotColor}`,
                  }}
                />
                <h3 className="font-mono-tech text-[11px] tracking-[0.2em] uppercase text-white/75 group-hover:text-white transition-colors font-semibold">
                  {box.label}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {box.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded bg-white/[0.03] border border-white/[0.08] hover:border-white/25 hover:bg-white/[0.08] font-mono-tech text-[10px] tracking-[0.14em] uppercase text-white/70 hover:text-white transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
