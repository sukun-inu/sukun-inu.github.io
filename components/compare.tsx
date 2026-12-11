'use client';

import { useState } from 'react';

/** 2枚の写真を重ねて、つまみを動かして見比べる */
export function Compare({
  before,
  after,
  beforeLabel,
  afterLabel,
  alt
}: {
  before: string;
  after: string;
  beforeLabel: string;
  afterLabel: string;
  alt: string;
}) {
  const [pos, setPos] = useState(50);
  return (
    <div className="relative select-none overflow-hidden rounded-xl border">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={after} alt={`${alt}（${afterLabel}）`} className="block w-full" draggable={false} />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={before} alt={`${alt}（${beforeLabel}）`} className="block w-full" draggable={false} />
      </div>
      <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white/90" style={{ left: `${pos}%` }}>
        <span className="absolute left-1/2 top-1/2 flex size-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/80 bg-black/50 text-xs text-white backdrop-blur">⇆</span>
      </div>
      <span className="absolute left-3 top-3 rounded-md bg-black/70 px-2 py-0.5 text-xs font-medium text-white backdrop-blur">{beforeLabel}</span>
      <span className="absolute right-3 top-3 rounded-md bg-foreground px-2 py-0.5 text-xs font-medium text-background">{afterLabel}</span>
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={`${beforeLabel}と${afterLabel}を見比べる`}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
