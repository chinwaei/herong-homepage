import { Download, Volume2 } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="mx-auto max-w-6xl px-6 md:px-10 py-16">
        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div>
            <p className="font-mono text-xs tracking-[0.25em] text-mut">CONTACT</p>
            <a
              href="mailto:chenherong@mails.neu.edu.cn"
              className="mt-4 inline-block font-serif text-xl md:text-2xl border-b border-line hover:border-indigo2 hover:text-indigo2 transition-colors"
            >
              chenherong@mails.neu.edu.cn
            </a>
            <p className="mt-4 text-sm text-mut">可1周内到岗 · 可连续实习6个月</p>
          </div>

          <div className="md:text-right">
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="inline-flex items-center gap-2 border border-ink px-5 py-3 text-sm tracking-wide hover:bg-ink hover:text-paper transition-colors"
            >
              <Download size={14} strokeWidth={1.5} />
              下载简历
            </a>
            <p className="mt-6 font-mono text-[11px] text-mut tracking-wider">
              Built with AI tools, calibrated by hand.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function AudioToggle() {
  return (
    <button
      disabled
      title="音频待补充（静音）"
      className="fixed bottom-5 right-5 z-40 w-10 h-10 rounded-full border border-line bg-paper/90 backdrop-blur-sm flex items-center justify-center opacity-50 cursor-not-allowed"
    >
      <Volume2 size={15} strokeWidth={1.5} className="text-mut" />
    </button>
  );
}
