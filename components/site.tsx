'use client';

import * as React from 'react';
import Link from 'next/link';
import { Home, IdCard, LayoutGrid, Wrench } from 'lucide-react';
import { Dock, DockIcon } from '@/components/ui/dock';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

export const GITHUB = 'https://github.com/sukun-inu';
export const X_URL = 'https://x.com/D01Ykm5h';

const NAV = [
  { href: '/', label: 'トップ', icon: Home },
  { href: '/about/', label: 'まとめ', icon: IdCard },
  { href: '/#works', label: '実績', icon: LayoutGrid },
  { href: '/#services', label: '頼めること', icon: Wrench }
];

/** 画面の下に浮かぶナビ（Magic UI の Dock） */
export function Navbar() {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center print:hidden">
      <Dock
        direction="middle"
        iconMagnification={52}
        className="pointer-events-auto mt-0 h-14 bg-background/80 shadow-sm backdrop-blur-md"
      >
        {NAV.map(({ href, label, icon: Icon }) => (
          <DockIcon key={href} className="group relative">
            <Link href={href} aria-label={label} className="flex size-full items-center justify-center">
              <Icon className="size-5" />
            </Link>
            <Tip>{label}</Tip>
          </DockIcon>
        ))}
        <Separator orientation="vertical" className="mx-1 h-8" />
        <DockIcon className="group relative">
          <a href={X_URL} target="_blank" rel="noopener noreferrer" aria-label="X" className="flex size-full items-center justify-center">
            <XIcon className="size-[18px]" />
          </a>
          <Tip>X</Tip>
        </DockIcon>
        <DockIcon className="group relative">
          <a href={GITHUB} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="flex size-full items-center justify-center">
            <GitHubIcon className="size-5" />
          </a>
          <Tip>GitHub</Tip>
        </DockIcon>
      </Dock>
    </div>
  );
}

function Tip({ children }: { children: React.ReactNode }) {
  return (
    <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border bg-background px-2 py-1 text-xs opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
      {children}
    </span>
  );
}

export function Footer() {
  return (
    <footer className="mx-auto mt-24 max-w-3xl px-5 pb-28 pt-8 text-sm text-muted-foreground print:mt-12 print:pb-0">
      <Separator className="mb-6" />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="flex items-center gap-2 font-medium text-foreground"><img src="/avatar.jpg" alt="" className="size-6 rounded-full" />D01Y</span>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <a href={X_URL} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">X @D01Ykm5h</a>
          <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">GitHub</a>
        </div>
      </div>
    </footer>
  );
}

export function GitHubIcon({ className = 'size-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className={cn(className)}>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

/** 印刷の前に「くわしい記録」を開いておく */
export function PrintPrep() {
  React.useEffect(() => {
    const open = () => document.querySelectorAll('details').forEach((d) => d.setAttribute('open', ''));
    window.addEventListener('beforeprint', open);
    return () => window.removeEventListener('beforeprint', open);
  }, []);
  return null;
}

export function XIcon({ className = 'size-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={cn(className)}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}
