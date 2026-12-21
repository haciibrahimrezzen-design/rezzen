import { useState } from 'react';
import { PawSvg } from './StorySvg';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  imgClassName = 'w-full h-full object-cover',
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-meadow via-canvas to-sun-soft text-teal ${className}`}
        role="img"
        aria-label={alt}
      >
        <PawSvg className="w-20 h-20 opacity-70" />
        <span className="mt-2 px-4 text-center text-sm font-semibold text-ink-muted">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-meadow ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={imgClassName}
      />
    </div>
  );
}
