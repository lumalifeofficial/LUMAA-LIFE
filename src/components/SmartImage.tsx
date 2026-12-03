import { useState } from 'react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapClassName?: string;
  blurUp?: boolean;
}

export function SmartImage({
  src,
  alt,
  className = '',
  wrapClassName = '',
  blurUp = false,
}: SmartImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-brand-cream via-light-surface-container to-brand-butter/40 text-light-secondary p-4 text-center ${wrapClassName || className}`}
        role="img"
        aria-label={alt}
      >
        <span className="material-symbols-outlined text-[32px] text-light-primary/70 mb-1" aria-hidden="true">
          redeem
        </span>
        <span className="font-label text-label-sm text-light-on-surface-variant line-clamp-2">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onLoad={() => setLoaded(true)}
      onError={() => setErrored(true)}
      className={`${className} ${blurUp ? `blur-up-img ${loaded ? 'is-loaded' : ''}` : ''}`}
    />
  );
}
