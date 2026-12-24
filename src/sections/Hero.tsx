import { CapeGirl } from '@/components/CapeGirl';
import { scrollToId } from '@/lib/hooks';
import { useState } from 'react';

const INDEX = [
  { key: 'H', word: 'Horizon', zh: '地平线', desc: '学贯中西，18岁北上', target: 'horizon' },
  { key: 'E', word: 'Explorer', zh: '探索者', desc: '跨界试错，走进真实', target: 'explorer' },
  { key: 'R', word: 'Root', zh: '扎根', desc: '在悬而未决里向下扎根', target: 'root' },
  { key: 'O', word: 'Odyssey', zh: '奥德赛', desc: '20多岁的生长痛与远行', target: 'odyssey' },
] as const;

export function Hero() {
  const [open, setOpen] = useState(false);

  const go = (target: string) => scrollToId(target);

  return (
    <section id="home" className="min-h-screen flex items-center pt-20">
      <div className="mx-auto w-full max-w-6xl px-6 md:px-10 grid md:grid-cols-2 gap-12 md:gap-8 items-center">
        {/* Left: text */}
        <div className="order-1">
          <p className="font-mono text-xs tracking-[0.25em] text-mut">PORTFOLIO / 2027</p>

          <p className="mt-10 font-serif text-5xl md:text-6xl leading-none tracking-tight">
            I AM 陈和荣
          </p>

          <h1 className="mt-6 font-serif text-3xl md:text-4xl leading-snug">
            He Rong has a{' '}
            <button
              onClick={() => setOpen((v) => !v)}
              className="text-verm border-b border-verm/50 hover:border-verm transition-colors duration-300"
            >
              Hero
            </button>{' '}
            dream
          </h1>

          <p className="mt-3 text-lg text-mut">和荣有个英雄梦</p>

          <p className="mt-8 font-mono text-xs tracking-wider text-mut">
            HERONG = HERO + ongoing
          </p>

          <button
            onClick={() => setOpen((v) => !v)}
            className="mt-8 inline-block border border-ink px-6 py-3 text-sm tracking-wide hover:bg-ink hover:text-paper transition-colors duration-300"
          >
            拆开英雄梦 / Unpack HERO
          </button>

          {/* HERO index */}
          <div
            className={`overflow-hidden transition-all duration-700 ${open ? 'max-h-96 opacity-100 mt-8' : 'max-h-0 opacity-0'}`}
          >
            <ul className="border-t border-line">
              {INDEX.map((item) => (
                <li key={item.key} className="border-b border-line">
                  <button
                    onClick={() => go(item.target)}
                    className="group w-full flex items-baseline gap-4 py-3 text-left hover:bg-white/60 transition-colors duration-200 px-2 -mx-2"
                  >
                    <span className="font-serif text-2xl text-verm w-6 shrink-0">{item.key}</span>
                    <span className="font-mono text-xs tracking-widest text-ink group-hover:text-indigo2 transition-colors">
                      {item.word}
                    </span>
                    <span className="text-sm text-ink/80">{item.zh}</span>
                    <span className="ml-auto hidden sm:block font-mono text-[11px] text-mut group-hover:text-indigo2 transition-colors">
                      {item.desc} →
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm leading-relaxed text-mut max-w-md">
              不是超级英雄，是在语言、数据、代码与人之间，让信息不失真、让分歧能落地、让工具保留温度的人。
            </p>
          </div>
        </div>

        {/* Right: illustration */}
        <div className="order-2 flex justify-center md:justify-end">
          <CapeGirl />
        </div>
      </div>
    </section>
  );
}
