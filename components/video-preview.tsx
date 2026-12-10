'use client';

import { useRef, useState } from 'react';
import { Play } from 'lucide-react';

/** 音なしの短いループを流しておき、押されたら本編（音あり）を再生する */
export function VideoPreview({
  loop,
  full,
  poster,
  label
}: {
  loop: string;
  full: string;
  poster: string;
  label: string;
}) {
  const [playing, setPlaying] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  if (playing) {
    return (
      <video
        ref={ref}
        src={full}
        poster={poster}
        controls
        autoPlay
        playsInline
        className="w-full bg-black"
      />
    );
  }
  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`${label}を再生する（音が出ます）`}
      className="group relative block w-full cursor-pointer bg-black"
    >
      <video
        src={loop}
        poster={poster}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        className="w-full motion-reduce:hidden"
      />
      <img src={poster} alt="" className="hidden w-full motion-reduce:block" />
      <span className="absolute inset-0 flex items-center justify-center bg-black/10 transition-colors group-hover:bg-black/25">
        <span className="flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm font-medium text-black shadow-sm backdrop-blur transition-transform group-hover:scale-105">
          <Play className="size-4 fill-current" />
          再生する（音あり・約2分20秒）
        </span>
      </span>
    </button>
  );
}
