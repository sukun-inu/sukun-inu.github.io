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
    <div className="relative select-none overflow-hidden rounded-box border border-base-300">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={after} alt={`${alt}（${afterLabel}）`} className="block w-full" draggable={false} />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={before} alt={`${alt}（${beforeLabel}）`} className="block w-full" draggable={false} />
      </div>
      <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white/90" style={{ left: `${pos}%` }} />
      <span className="badge badge-neutral badge-sm absolute left-3 top-3">{beforeLabel}</span>
      <span className="badge badge-primary badge-sm absolute right-3 top-3">{afterLabel}</span>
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
