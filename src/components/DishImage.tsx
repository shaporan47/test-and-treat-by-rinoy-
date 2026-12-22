import { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';
import { CategoryId } from '../types';

interface DishImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  category?: Exclude<CategoryId, 'all'>;
}

export function DishImage({ src, alt, className = '', fallbackTitle }: DishImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#FAF8F4] via-[#F3EFE7] to-[#E8DDC4] text-[#8C6A1D] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <UtensilsCrossed className="w-8 h-8 mb-2 opacity-75" strokeWidth={1.5} />
        {fallbackTitle && (
          <span className="text-sm font-medium text-[#5C5447] line-clamp-2">{fallbackTitle}</span>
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
    />
  );
}
