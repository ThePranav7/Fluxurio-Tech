import { useState } from 'react';
import { Layers } from 'lucide-react';

interface StudioImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function StudioImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'Fluxurious Tech',
  loading = 'eager',
}: StudioImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#F1EFEA] via-[#E8E5DE] to-[#DCE3F2] text-[#484742] p-6 text-center"
      >
        <Layers className="w-6 h-6 text-[#1D4ED8]" strokeWidth={1.5} />
        <span className="font-display text-sm font-medium tracking-tight text-[#111111]">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
