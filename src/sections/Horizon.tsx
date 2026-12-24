import { BOOKS, BookModal, useBookModal } from './books';
import { scrollToId } from '@/lib/hooks';
const TAGS = ['高中理想', '学贯中西', '18岁独自北上', 'EN·FR·KO·DE 四种语境'];

export function Horizon() {
  const { active, open, close } = useBookModal();

  return (
    <section id="horizon" className="min-h-screen py-24 md:py-32 border-t border-line">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <p className="font-mono text-xs tracking-[0.25em] text-mut">Horizon</p>

        <div className="mt-8 grid lg:grid-cols-[1.2fr_1fr] gap-10 items-end">
          <div>
            <h2 className="font-serif text-4xl md:text-5xl tracking-tight">Horizon</h2>
            <p className="mt-8 font-serif text-2xl md:text-3xl leading-snug">
              去北方之前，地平线先由几本书撑开。
            </p>
            <p className="mt-4 text-sm md:text-base text-mut leading-relaxed max-w-xl">
              高中时想“学贯中西”；18岁，一个人从浙江飞到北方，想看看不一样的世界。
            </p>
          </div>
          <ul className="flex flex-wrap gap-2 lg:justify-end">
            {TAGS.map((t) => (
              <li
                key={t}
                className="font-mono text-[11px] tracking-wider border border-line px-3 py-1.5 text-mut"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* books */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {BOOKS.map((book, i) => (
            <div key={book.no} className={i % 2 === 1 ? 'md:mt-6' : ''}>
              <button
                onClick={() => open(book)}
                className="group relative block w-full overflow-hidden text-left rounded-[2px] border border-[#D8D3C8] shadow-sm transition-all duration-[250ms] hover:-translate-y-1 hover:border-indigo2 hover:shadow-[0_12px_24px_rgba(20,20,20,0.12)] focus:outline-none focus-visible:border-indigo2"
                style={{ aspectRatio: '3 / 4', backgroundColor: book.bg }}
                aria-label={`打开《${book.title}》引文`}
              >
                <img
                  src={book.image}
                  alt={`《${book.title}》书封`}
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />
                <span className="absolute left-3 top-3 z-10 rounded-sm bg-paper/90 px-2 py-1 font-mono text-[11px] tracking-widest text-ink shadow-sm">
                  {book.no}
                </span>
              </button>
              <p className="mt-3 font-mono text-[11px] text-mut tracking-wide">
                关键词：{book.keyword}
              </p>
            </div>
          ))}
        </div>

        {/* closing line + pointer to next screen */}
        <div className="mt-16 relative">
          <p className="text-sm text-mut leading-relaxed max-w-2xl">
            那时我以为英雄是“学贯中西”；后来才知道，英雄是先承认每种语言都有自己的盲区，再去做那个校准的人。书页合上之后——轮到自己走进世界。
          </p>
          <div className="mt-10 hidden md:flex items-center gap-4 justify-end">
            <span className="font-mono text-[11px] text-mut tracking-widest">Next → Explorer</span>
            <svg width="120" height="24" className="text-mut" aria-hidden>
              <line x1="0" y1="12" x2="120" y2="12" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" />
              <path d="M114 7 l6 5 -6 5" fill="none" stroke="currentColor" strokeWidth="1" />
            </svg>
          </div>
          <button
            onClick={() => scrollToId('explorer')}
            className="mt-6 md:hidden font-mono text-[11px] tracking-widest text-mut"
          >
            Next → Explorer ↓
          </button>
        </div>
      </div>

      {active && <BookModal book={active} onClose={close} />}
    </section>
  );
}
