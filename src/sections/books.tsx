import { useEffect, useState } from 'react';

export interface Book {
  no: string;
  title: string;
  sub: string;
  author: string;
  lang: string;
  bg: string;
  image: string;
  keyword: string;
  quote: string;
  quoteZh: string;
}

export const BOOKS: Book[] = [
  {
    no: '01',
    title: '绿山墙的安妮',
    sub: 'Anne of Green Gables',
    author: '蒙哥马利',
    lang: 'EN',
    bg: '#F2F1ED',
    image: '/IMG_2912.JPG',
    keyword: '想象力与倔强',
    quote: 'Tomorrow is always fresh, with no mistakes in it yet.',
    quoteZh: '明天总是崭新的，还没有任何错误。',
  },
  {
    no: '02',
    title: '小王子',
    sub: 'Le Petit Prince',
    author: '圣埃克苏佩里',
    lang: 'FR',
    bg: '#F6F1D9',
    image: '/IMG_2913.JPG',
    keyword: '看见看不见的东西',
    quote: "On ne voit bien qu'avec le cœur. L'essentiel est invisible pour les yeux.",
    quoteZh: '真正重要的东西，眼睛看不见，只有用心才能看清。',
  },
  {
    no: '03',
    title: '素食者',
    sub: 'The Vegetarian',
    author: '韩江',
    lang: 'KO',
    bg: '#E4E9E2',
    image: '/IMG_2914大.jpeg',
    keyword: '边界与拒绝',
    quote: '我想成为一棵树，把根深深扎进土里。',
    quoteZh: 'I wanted to become a tree.',
  },
  {
    no: '04',
    title: '悉达多',
    sub: 'Siddhartha',
    author: '黑塞',
    lang: 'DE',
    bg: '#E9E8E3',
    image: '/IMG_2915大.jpeg',
    keyword: '离开教义，去经历',
    quote: 'Knowledge can be communicated, but not wisdom.',
    quoteZh: '知识可以传授，但智慧不能。',
  },
];

export function BookModal({ book, onClose }: { book: Book; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-6"
      style={{ background: 'rgba(20,20,20,0.6)' }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-paper border border-line px-8 py-12 md:px-14 md:py-16 text-center"
        onClick={(e) => e.stopPropagation()}
        style={{ animation: 'rise-fade 0.5s ease-out both' }}
      >
        <button
          onClick={onClose}
          aria-label="关闭"
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center font-mono text-sm text-mut hover:text-ink border border-transparent hover:border-line transition-colors"
        >
          ×
        </button>
        <p className="font-mono text-[11px] tracking-[0.3em] text-mut">{book.no}</p>
        <p className="mt-6 font-serif text-xl md:text-2xl leading-relaxed text-ink">
          “{book.quote}”
        </p>
        <p className="mt-6 text-sm text-mut leading-relaxed">{book.quoteZh}</p>
        <div className="mt-10 pt-6 border-t border-line flex items-center justify-center gap-4">
          <span className="font-serif text-sm">{book.title}</span>
          <span className="font-mono text-[11px] text-mut">{book.keyword}</span>
        </div>
      </div>
    </div>
  );
}

export function useBookModal() {
  const [active, setActive] = useState<Book | null>(null);
  return { active, open: setActive, close: () => setActive(null) };
}
