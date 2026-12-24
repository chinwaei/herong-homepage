import { useEffect, useRef, useState } from 'react';
import { useInView } from '@/lib/hooks';

function useDrawIn(active: boolean, delay: number, duration: number) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!active) return;
    const t = window.setTimeout(() => setOn(true), delay);
    return () => window.clearTimeout(t);
  }, [active, delay]);
  return {
    style: {
      strokeDasharray: 1000,
      strokeDashoffset: on ? 0 : 1000,
      transition: `stroke-dashoffset ${duration}ms ease-in-out`,
    },
  };
}

export function Root() {
  const { ref, inView } = useInView<HTMLElement>(0.3);
  const [stage, setStage] = useState<1 | 2>(1);
  const [replayKey, setReplayKey] = useState(0);

  // auto advance ~2.5s after entering viewport
  useEffect(() => {
    if (!inView) return;
    const t = window.setTimeout(() => setStage(2), 2500);
    return () => window.clearTimeout(t);
  }, [inView, replayKey]);

  const replay = () => {
    setStage(1);
    setReplayKey((k) => k + 1);
  };

  const grew = stage === 2;

  const cross = useDrawIn(inView, 200, 1800);
  const roots = useDrawIn(grew, 300, 2400);
  const trunk = useDrawIn(grew, 1200, 2200);
  const crown = useDrawIn(grew, 2400, 2600);

  return (
    <section
      id="root"
      ref={ref}
      className="min-h-screen py-24 md:py-32"
      style={{ backgroundColor: '#141414', color: '#F2EFE9' }}
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <p className="font-mono text-xs tracking-[0.25em] text-[#9A9E98]">Root</p>

        <div className="mt-10 grid lg:grid-cols-2 gap-12 items-center">
          {/* SVG scene */}
          <div className="relative order-2 lg:order-1">
            <svg viewBox="0 0 420 420" className="w-full max-w-md mx-auto h-auto" role="img" aria-label="十字路口生长为树">
              {/* stage 1: crossroads */}
              <g
                stroke="#7C8798"
                fill="none"
                strokeWidth="1.2"
                style={{
                  opacity: grew ? 0 : 1,
                  transition: 'opacity 1.5s ease',
                }}
              >
                <line x1="60" y1="250" x2="360" y2="250" strokeDasharray="5 6" />
                <line x1="210" y1="80" x2="210" y2="380" strokeDasharray="5 6" />
                <line x1="100" y1="150" x2="320" y2="340" strokeDasharray="4 8" opacity="0.5" />
                <line x1="320" y1="150" x2="100" y2="340" strokeDasharray="4 8" opacity="0.5" />
              </g>
              {/* breathing dot / leaf */}
              <g
                style={{
                  opacity: grew ? 0 : 1,
                  transition: 'opacity 1.5s ease',
                }}
              >
                <circle cx="210" cy="250" r="4" fill="#B7CFB8" className="animate-breathe" />
                <path
                  d="M210 240 c8 -10 8 -18 0 -24 c-8 6 -8 14 0 24 Z"
                  fill="none"
                  stroke="#B7CFB8"
                  strokeWidth="1"
                  className="animate-drift"
                />
              </g>

              {/* stage 2: ground line */}
              <line
                x1="40"
                y1="260"
                x2="380"
                y2="260"
                stroke="#5E7863"
                strokeWidth="1.2"
                style={{
                  ...roots.style,
                  strokeDasharray: 600,
                  strokeDashoffset: grew ? 0 : 600,
                  transition: 'stroke-dashoffset 1.6s ease-out',
                }}
              />

              {/* roots extending below */}
              <g stroke="#5E7863" fill="none" strokeWidth="1.2" strokeLinecap="round">
                <path d="M210 260 C200 300 170 320 140 350" style={roots.style} />
                <path d="M210 260 C220 305 250 325 285 355" style={roots.style} />
                <path d="M210 260 C210 310 205 340 200 380" style={roots.style} opacity="0.7" />
                <path d="M175 325 C160 330 150 328 138 324" style={roots.style} opacity="0.6" />
                <path d="M250 322 C265 330 275 330 288 326" style={roots.style} opacity="0.6" />
              </g>

              {/* trunk & branches */}
              <g stroke="#7FA086" fill="none" strokeWidth="1.6" strokeLinecap="round">
                <path d="M210 260 C209 220 208 170 210 120" style={trunk.style} />
                <path d="M210 200 C190 180 175 165 160 140" style={trunk.style} strokeWidth="1.2" />
                <path d="M210 185 C232 165 250 155 268 132" style={trunk.style} strokeWidth="1.2" />
                <path d="M210 150 C200 130 196 118 190 100" style={trunk.style} strokeWidth="1" />
                <path d="M210 140 C224 124 230 112 236 96" style={trunk.style} strokeWidth="1" />
              </g>

              {/* crown leaves / light dots */}
              <g style={crown.style} strokeDasharray="0">
                {[
                  [160, 132], [150, 118], [172, 110], [268, 124], [282, 112], [258, 100],
                  [190, 92], [210, 78], [232, 88], [204, 112], [224, 118], [176, 140],
                  [246, 138], [214, 60], [192, 70],
                ].map(([cx, cy], i) => (
                  <g key={i}>
                    <circle
                      cx={cx}
                      cy={cy}
                      r="2.2"
                      fill={i % 3 === 0 ? '#B7CFB8' : '#7FA086'}
                      className="animate-breathe"
                      style={{ animationDelay: `${(i % 5) * 0.6}s` }}
                    />
                  </g>
                ))}
                <path d="M150 130 c10 -18 40 -60 60 -68" fill="none" stroke="#7FA086" strokeWidth="0.8" opacity="0.5" />
                <path d="M270 128 c-10 -20 -38 -58 -58 -66" fill="none" stroke="#7FA086" strokeWidth="0.8" opacity="0.5" />
              </g>

              {/* root labels */}
              <g
                className="font-mono"
                style={{
                  opacity: grew ? 1 : 0,
                  transition: 'opacity 1.2s ease 1.8s',
                }}
              >
                <text x="120" y="372" fill="#B7CFB8" fontSize="9" fontFamily="IBM Plex Mono, monospace">语言</text>
                <text x="196" y="400" fill="#B7CFB8" fontSize="9" fontFamily="IBM Plex Mono, monospace">数据</text>
                <text x="286" y="378" fill="#B7CFB8" fontSize="9" fontFamily="IBM Plex Mono, monospace">现场</text>
              </g>
            </svg>
          </div>

          {/* copy, cross-fading */}
          <div className="order-1 lg:order-2 relative min-h-[240px]">
            <div
              className="fade-text"
              style={{ opacity: grew ? 0 : 1, transform: grew ? 'translateY(-8px)' : 'none' }}
            >
              <h2 className="font-serif text-4xl md:text-5xl tracking-tight">
                Root
              </h2>
              <p className="mt-8 font-serif text-2xl md:text-3xl leading-snug">
                很多事悬而未决，像站在十字路口的风里。
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#9A9E98] max-w-md">
                秋招、拒掉不满意的 offer、看不清下一站——飘零感不是失败，是根还在找土壤。
              </p>
              <button
                onClick={() => setStage(2)}
                disabled={grew}
                className="mt-8 border border-[#7FA086] px-6 py-3 text-sm tracking-wide text-[#B7CFB8] hover:bg-[#7FA086]/10 transition-colors disabled:opacity-40"
              >
                向下扎根 · Grow Roots
              </button>
            </div>

            <div
              className="fade-text absolute inset-0 flex flex-col justify-center"
              style={{ opacity: grew ? 1 : 0, transform: grew ? 'none' : 'translateY(8px)', pointerEvents: grew ? 'auto' : 'none' }}
            >
              <h2 className="font-serif text-4xl md:text-5xl tracking-tight">
                Root
              </h2>
              <p className="mt-8 font-serif text-2xl md:text-3xl leading-snug text-[#B7CFB8]">
                在悬而未决里，向下扎根。
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#9A9E98] max-w-md">
                曾以为成长是找到确定，后来发现——与不确定共存，才是生活的奥秘。不再等风停，把根扎进语言、数据、代码与现场。
              </p>
            </div>
          </div>
        </div>

        {/* bottom controls */}
        <div className="mt-14 flex items-center justify-between">
          <span className="font-mono text-[11px] text-[#9A9E98]">root@uncertainty: ~/growing</span>
          <button
            onClick={replay}
            className="font-mono text-[11px] tracking-widest border border-[#5E7863] px-4 py-2 text-[#B7CFB8] hover:border-[#7FA086] transition-colors"
          >
            ↻ 重播生长
          </button>
        </div>
      </div>
    </section>
  );
}
