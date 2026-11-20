import { useState } from 'react';
import { Factory } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  label?: string;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  priority = false,
  label,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EAF4FB] to-slate-100 text-[#092D5E] p-6 text-center ${className}`}
      >
        <Factory className="w-8 h-8 text-[#20A9E8] mb-2" aria-hidden="true" />
        <span className="text-xs font-medium text-[#53677D] max-w-[220px] leading-snug">
          {label || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
