import { useEffect, useState } from 'react';
import { useInView } from '@/lib/hooks';
import { AudioPlaceholder } from '@/components/AudioPlaceholder';

const STARS: Array<[number, number]> = [
  [60, 90], [120, 60], [185, 95], [250, 55], [315, 85], [370, 60],
  [90, 140], [220, 130], [340, 135],
];

export function Odyssey() {
  const { ref, inView } = useInView<HTMLElement>(0.3);
  const [stage, setStage] = useState<1 | 2>(1);
  const [replayKey, setReplayKey] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const t = window.setTimeout(() => setStage(2), 2000);
    return () => window.clearTimeout(t);
  }, [inView, replayKey]);

  const replay = () => {
    setStage(1);
    setReplayKey((k) => k + 1);
  };

  const sailing = stage === 2;

  return (
    <section
      id="odyssey"
      ref={ref}
      className="min-h-screen py-24 md:py-32 relative overflow-hidden"
      style={{ backgroundColor: '#0E1720', color: '#F2EFE9' }}
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10 relative z-10">
        <p className="font-mono text-xs tracking-[0.25em] text-[#9A9E98]">Odyssey</p>

        <div className="mt-10 grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative min-h-[240px]">
            <div
              className="fade-text"
              style={{ opacity: sailing ? 0 : 1, transform: sailing ? 'translateY(-8px)' : 'none', position: sailing ? 'absolute' : 'relative', inset: 0 }}
            >
              <h2 className="font-serif text-4xl md:text-5xl tracking-tight">
                Odyssey
              </h2>
              <p className="mt-8 font-serif text-2xl md:text-3xl leading-snug">
                二十多岁，是一段被拉长的奥德赛时期。
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#9A9E98] max-w-md">
                漂泊不是掉队，生长痛不是失败。
              </p>
              <button
                onClick={() => setStage(2)}
                disabled={sailing}
                className="mt-8 border border-[#7C8798] px-6 py-3 text-sm tracking-wide text-[#F2EFE9] hover:bg-white/5 transition-colors disabled:opacity-40"
              >
                校准航线 · Set Sail
              </button>
            </div>

            <div
              className="fade-text"
              style={{
                opacity: sailing ? 1 : 0,
                transform: sailing ? 'none' : 'translateY(8px)',
                position: sailing ? 'relative' : 'absolute',
                inset: sailing ? 'auto' : 0,
                pointerEvents: sailing ? 'auto' : 'none',
              }}
            >
              <h2 className="font-serif text-4xl md:text-5xl tracking-tight">
                Odyssey
              </h2>
              <p className="mt-8 font-serif text-2xl md:text-3xl leading-snug">
                不再等风平浪静，带着根，自己校准航线。
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#9A9E98] max-w-md">
                奥德赛不是找到标准答案，是在漫长海上，学会看星、校准，并继续走。
              </p>
            </div>
          </div>

          {/* sea / sky scene */}
          <div>
            <svg viewBox="0 0 420 320" className="w-full h-auto" role="img" aria-label="星空、海面与小舟">
              {/* stars */}
              {STARS.map(([x, y], i) => (
                <circle
                  key={`${replayKey}-${i}`}
                  cx={x}
                  cy={y}
                  r="1.6"
                  fill="#F2EFE9"
                  className="animate-breathe"
                  style={{ animationDelay: `${(i % 4) * 0.8}s` }}
                />
              ))}

              {/* constellation lines, drawn sequentially when sailing */}
              <g stroke="#B7CFB8" strokeWidth="0.9" fill="none" opacity={sailing ? 0.9 : 0}>
                {STARS.slice(0, -1).map(([x, y], i) => {
                  const [nx, ny] = STARS[i + 1];
                  return (
                    <line
                      key={i}
                      x1={x}
                      y1={y}
                      x2={nx}
                      y2={ny}
                      style={{
                        strokeDasharray: 400,
                        strokeDashoffset: sailing ? 0 : 400,
                        transition: `stroke-dashoffset 1.2s ease ${i * 0.35}s, opacity 0.8s ease`,
                      }}
                    />
                  );
                })}
              </g>

              {/* horizon */}
              <line x1="0" y1="210" x2="420" y2="210" stroke="#F2EFE9" strokeWidth="0.8" opacity="0.8" />

              {/* water waves */}
              <g stroke="#7C8798" strokeWidth="0.8" fill="none" opacity="0.7">
                {[0, 1, 2].map((row) => (
                  <g key={row} className="wave-shift" style={{ animationDuration: `${12 + row * 4}s` }}>
                    {[...Array(7)].map((_, i) => (
                      <path
                        key={i}
                        d={`M${-80 + i * 80} ${236 + row * 28} q20 -6 40 0 t40 0`}
                      />
                    ))}
                  </g>
                ))}
              </g>

              {/* boat / light dot */}
              <g
                className="boat-sway"
                style={{
                  transformOrigin: '210px 205px',
                  transform: sailing ? 'translateX(60px)' : 'translateX(0)',
                  transition: 'transform 6s ease-in-out',
                }}
              >
                <path d="M196 205 h28 l-6 8 h-16 Z" fill="none" stroke="#F2EFE9" strokeWidth="1.2" />
                <line x1="210" y1="205" x2="210" y2="188" stroke="#F2EFE9" strokeWidth="1" />
                <path d="M210 188 l10 12 h-10 Z" fill="#F2EFE9" opacity="0.9" />
                <circle cx="210" cy="203" r="1.6" fill="#F2EFE9" className="animate-breathe" />
              </g>
            </svg>
          </div>
        </div>

        <div className="mt-12 flex items-center justify-between">
          <AudioPlaceholder label="音频待补充：海浪 / 风声 / 朗读" dark />
          <button
            onClick={replay}
            className="font-mono text-[11px] tracking-widest border border-[#7C8798] px-4 py-2 text-[#F2EFE9] hover:border-[#F2EFE9] transition-colors"
          >
            ↻ 重播航线
          </button>
        </div>
      </div>
    </section>
  );
}
