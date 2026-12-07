import React, { useEffect, useRef, useState } from 'react';
import { CarFront } from 'lucide-react';

interface ResilientImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackLabel?: string;
  containerClassName?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  containerClassName = '',
  fallbackLabel,
  loading = 'lazy',
  ...rest
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    setHasError(false);
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setIsLoaded(true);
    } else {
      setIsLoaded(false);
    }
  }, [src]);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackLabel || 'Houston Car Salon automotive detailing'}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#181818] via-[#121212] to-[#080808] text-[#A5A5A5] p-6 text-center ${containerClassName} ${className}`}
      >
        <CarFront className="w-10 h-10 text-[#FF6B00] mb-3 opacity-80" aria-hidden="true" />
        <span className="text-sm font-medium text-white/80 max-w-xs">
          {fallbackLabel || alt || 'Houston Car Salon'}
        </span>
      </div>
    );
  }

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onLoad={() => setIsLoaded(true)}
      onError={() => setHasError(true)}
      className={`transition-opacity duration-500 ease-out ${
        isLoaded ? 'opacity-100' : 'opacity-0'
      } ${className}`}
      {...rest}
    />
  );
};
