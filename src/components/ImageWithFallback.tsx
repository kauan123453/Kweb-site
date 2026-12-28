import { useState } from 'react';
import { Monitor } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  fallbackTitle,
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#141418] text-[#8B8B95] border border-white/10 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Monitor className="h-8 w-8 mb-3 opacity-60" strokeWidth={1.5} />
        {fallbackTitle && (
          <span className="text-sm font-medium text-[#F5F5F7] px-4 text-center">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
    />
  );
}
