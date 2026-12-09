import { useState } from 'react';
import { Gem } from 'lucide-react';
import { resolveImageSrc } from '../data/storeInfo';

interface JewelleryImageProps {
  src?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
  motifLabel?: string;
  variant?: 'ivory' | 'burgundy';
}

export function JewelleryImage({
  src,
  alt,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  eager = false,
  motifLabel,
  variant = 'ivory',
}: JewelleryImageProps) {
  const [failed, setFailed] = useState(false);
  const resolvedSrc = resolveImageSrc(src);

  const showFallback = !resolvedSrc || failed;

  if (showFallback) {
    const bgClass =
      variant === 'burgundy'
        ? 'bg-[#35121F] text-[#E4D2AA]'
        : 'bg-[#F3EDE4] text-[#4A1827]';

    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden p-6 text-center ${bgClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="pointer-events-none absolute inset-4 border border-[#C5A46D]/35" />
        <svg
          viewBox="0 0 64 64"
          className="mb-3 h-10 w-10 text-[#C5A46D]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          aria-hidden="true"
        >
          <path d="M18 22L26 14H38L46 22L32 48L18 22Z" />
          <path d="M18 22H46" />
          <path d="M26 14L24 22L32 48L40 22L38 14" />
        </svg>
        <span className="font-serif text-lg font-medium tracking-wide">
          {motifLabel || alt}
        </span>
        <span className="mt-1 text-[11px] tracking-[0.18em] uppercase text-[#A9854F]">
          Rupesh Jewellers
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#F3EDE4] ${className}`}>
      <img
        src={resolvedSrc}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={imgClassName}
      />
      <noscript>
        <div className="flex h-full items-center justify-center p-4">
          <Gem className="h-6 w-6 text-[#C5A46D]" />
        </div>
      </noscript>
    </div>
  );
}
