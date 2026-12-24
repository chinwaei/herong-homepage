import { Repeat, Shuffle, SkipBack, SkipForward, Play, Pause } from 'lucide-react';
import { useEffect, useState } from 'react';

interface Track {
  no: string;
  name: string;
  subtitle: string;
  start: string;
  end: string;
  image: string;
  objectPosition: string;
  dot: string;
}

const TRACKS: Track[] = [
  {
    no: '01',
    name: '万象智学 · AI 项目经理',
    subtitle: 'AI 学习平台 · 用户实证',
    start: '2025.04',
    end: '2025.09',
    image: '/IMG_2891.jpg',
    objectPosition: 'center',
    dot: '#C78363',
  },
  {
    no: '02',
    name: '阿那亚魔法节 · 志愿者',
    subtitle: '用户动线优化 · 现场运营',
    start: '2025.10',
    end: '2025.11',
    image: '/IMG_2889.JPG',
    objectPosition: 'center',
    dot: '#D5973E',
  },
  {
    no: '03',
    name: '中日婚礼 · 认识奈奈生',
    subtitle: '跨文化沟通 · 日语实践',
    start: '2025',
    end: '2025',
    image: '/IMG_2897.JPG',
    objectPosition: 'center',
    dot: '#9D8A7D',
  },
  {
    no: '04',
    name: '学而思 · 新教师培训',
    subtitle: '课程设计 · 表达与引导',
    start: '2026.05',
    end: '2026.05',
    image: '/IMG_2916.JPG',
    objectPosition: 'center',
    dot: '#8A765B',
  },
  {
    no: '05',
    name: '东软集团 · 软件工程师',
    subtitle: '对日银行系统 · Java / SQL',
    start: '2026.07',
    end: '2026.09',
    image: '/IMG_2898.JPG',
    objectPosition: 'center',
    dot: '#A86747',
  },
];

function CloudSticker({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 120 48" className={className} aria-hidden="true">
      <path
        d="M14 36h83c7 0 12-5 12-11 0-6-5-11-11-11-2-8-9-12-17-12-8 0-14 4-17 11-3-2-6-3-10-3-8 0-15 6-15 14H14C8 24 4 27 4 31c0 3 4 5 10 5Z"
        fill="#FFFDF8"
        stroke="#F2ECE2"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function Explorer() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [repeat, setRepeat] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setProgress((value) => {
        if (value >= 1) {
          if (repeat) return 0;
          setPlaying(false);
          return 1;
        }
        return value + 0.008;
      });
    }, 100);
    return () => window.clearInterval(timer);
  }, [playing, repeat]);

  const selectTrack = (index: number) => {
    setActive(index);
    setProgress(0);
    setPlaying(false);
  };

  const changeTrack = (direction: number) => {
    const next = (active + direction + TRACKS.length) % TRACKS.length;
    selectTrack(next);
  };

  const togglePlay = (index: number) => {
    if (index !== active) {
      setActive(index);
      setProgress(0);
      setPlaying(true);
      return;
    }
    setPlaying((value) => !value);
  };

  const shuffleTrack = () => {
    const choices = TRACKS.map((_, index) => index).filter((index) => index !== active);
    const next = choices[Math.floor(Math.random() * choices.length)];
    selectTrack(next);
  };

  return (
    <section id="explorer" className="min-h-screen border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-10">
        <div className="explorer-frame relative overflow-hidden rounded-[18px] border-[1.5px] border-ink px-4 py-10 shadow-[4px_5px_0_rgba(20,20,20,0.08)] sm:px-7 md:px-10 md:py-14">
          <CloudSticker className="pointer-events-none absolute left-4 top-5 w-16 opacity-90 sm:left-10 sm:w-20" />
          <CloudSticker className="pointer-events-none absolute right-4 top-24 w-14 opacity-80 sm:right-10 sm:w-20" />
          <CloudSticker className="pointer-events-none absolute bottom-4 left-16 w-16 opacity-90 sm:left-28 sm:w-24" />
          <CloudSticker className="pointer-events-none absolute bottom-6 right-10 w-14 opacity-80 sm:right-24 sm:w-20" />

          <div className="relative z-10 flex items-center justify-center">
            <h2 className="font-serif text-4xl tracking-tight text-ink md:text-5xl">Explorer</h2>
            <span className="absolute right-0 top-0 font-mono text-[11px] tracking-[0.2em] text-mut">02</span>
          </div>

          <div className="relative z-10 mt-10 -mx-1 overflow-x-auto pb-4 [scrollbar-width:thin] [scrollbar-color:#8A765B_transparent] sm:mt-14">
            <div className="flex w-max gap-5 px-1 sm:gap-6">
              {TRACKS.map((track, index) => {
                const isActive = index === active;
                const trackProgress = isActive ? progress : 0;
                return (
                  <article
                    key={track.no}
                    className={`w-[min(78vw,290px)] shrink-0 rounded-[14px] border bg-[#FBF5EC] p-3 transition-all duration-[250ms] sm:w-[290px] ${
                      isActive ? 'border-ink shadow-[0_8px_18px_rgba(20,20,20,0.16)]' : 'border-[#D7C6B4] shadow-[0_5px_0_rgba(20,20,20,0.08)] hover:-translate-y-1 hover:border-[#8A765B] hover:shadow-[0_10px_18px_rgba(20,20,20,0.14)]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => selectTrack(index)}
                      className="block w-full text-left"
                      aria-label={`选择 ${track.name}`}
                    >
                      <div className="aspect-[4/3] overflow-hidden rounded-[9px] bg-[#E9DDCE]">
                        <img
                          src={track.image}
                          alt={track.name}
                          className="h-full w-full object-cover"
                          style={{ objectPosition: track.objectPosition }}
                        />
                      </div>
                      <div className="mt-4 flex items-start gap-2">
                        <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: track.dot }} />
                        <span className="font-serif text-[17px] leading-snug text-ink">{track.name}</span>
                      </div>
                      <p className="mt-2 pl-4 font-mono text-[10px] leading-relaxed tracking-wide text-mut">{track.subtitle}</p>
                    </button>

                    <div className="mt-5">
                      <div className="relative h-1 rounded-full bg-[#E3D7C8]">
                        <div className="absolute left-0 top-0 h-1 rounded-full bg-[#8A765B]" style={{ width: `${trackProgress * 100}%` }} />
                        <span
                          className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#8A765B] bg-[#FBF5EC]"
                          style={{ left: `${trackProgress * 100}%` }}
                        />
                      </div>
                      <div className="mt-2 flex justify-between font-mono text-[10px] text-mut">
                        <span>{track.start}</span>
                        <span>{track.end}</span>
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#E3D7C8] pt-3 text-[#6B5B4B]">
                      <button type="button" onClick={shuffleTrack} aria-label="随机播放" className="p-1 transition-colors hover:text-ink">
                        <Shuffle size={14} strokeWidth={1.5} />
                      </button>
                      <button type="button" onClick={() => changeTrack(-1)} aria-label="上一首" className="p-1 transition-colors hover:text-ink">
                        <SkipBack size={15} strokeWidth={1.5} />
                      </button>
                      <button
                        type="button"
                        onClick={() => togglePlay(index)}
                        aria-label={isActive && playing ? '暂停' : '播放'}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-[#6B5B4B] transition-colors hover:bg-[#6B5B4B] hover:text-[#FBF5EC]"
                      >
                        {isActive && playing ? <Pause size={14} strokeWidth={1.5} /> : <Play size={14} strokeWidth={1.5} className="ml-0.5" />}
                      </button>
                      <button type="button" onClick={() => changeTrack(1)} aria-label="下一首" className="p-1 transition-colors hover:text-ink">
                        <SkipForward size={15} strokeWidth={1.5} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setRepeat((value) => !value)}
                        aria-label="循环播放"
                        className={`p-1 transition-colors hover:text-ink ${repeat ? 'text-[#8A765B]' : ''}`}
                      >
                        <Repeat size={14} strokeWidth={1.5} />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <p className="relative z-10 mt-4 text-center font-mono text-[10px] tracking-[0.18em] text-[#8A765B]">向左滑动，继续听见现场</p>
        </div>
      </div>
    </section>
  );
}
