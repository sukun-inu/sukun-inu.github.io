import Link from 'next/link';

const GITHUB = 'https://github.com/sukun-inu';

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-base-300 bg-base-100/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="text-[15px] font-bold tracking-tight">
          D01Y
        </Link>
        <nav className="flex items-center gap-1 text-sm">
          <Link href="/#works" className="btn btn-ghost btn-sm font-medium">
            実績
          </Link>
          <Link href="/#services" className="btn btn-ghost btn-sm font-medium">
            頼めること
          </Link>
          <a
            href={GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm font-medium"
          >
            <GitHubIcon />
            GitHub
          </a>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-24 border-t border-base-300">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-8 text-sm text-base-content/60 sm:px-6">
        <span>D01Y</span>
        <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
          github.com/sukun-inu
        </a>
      </div>
    </footer>
  );
}

export function GitHubIcon({ className = 'size-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

/** 記事ページ（MDX）の外枠 */
export function Article({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl px-4 pt-10 sm:px-6">
      <Link href="/" className="btn btn-ghost btn-sm -ml-3 mb-6 text-base-content/70">
        ← トップへ
      </Link>
      <article className="article rounded-box border border-base-300 bg-base-100 p-6 sm:p-10">
        {children}
      </article>
    </div>
  );
}
