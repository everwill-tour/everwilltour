import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  darkSurface?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
  darkSurface = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`w-full h-full flex flex-col items-center justify-center p-6 text-center ${
          darkSurface
            ? 'bg-gradient-to-br from-navy-surface via-navy to-navy-elevated text-on-navy'
            : 'bg-gradient-to-br from-light-surface-container via-light-surface-container-low to-light-surface-container-high text-light-on-surface'
        }`}
      >
        <span
          className={`material-symbols-outlined text-headline-lg mb-2 ${
            darkSurface ? 'text-gold-bright' : 'text-gold-dark'
          }`}
          aria-hidden="true"
        >
          landscape
        </span>
        <span className="font-headline text-title-md text-balance">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
