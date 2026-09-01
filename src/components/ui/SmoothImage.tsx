'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image, { ImageProps } from 'next/image';

interface SmoothImageProps extends Omit<ImageProps, 'onLoad'> {
  containerClassName?: string;
  fallbackSrc?: string;
}

export function SmoothImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  style = {},
  fallbackSrc = 'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=800&q=80',
  ...rest
}: SmoothImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [imgSrc, setImgSrc] = useState(src);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // Safety fallback: always show image after 3s even if onLoad never fires (ngrok, slow networks)
    timerRef.current = setTimeout(() => setIsLoaded(true), 3000);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleLoad = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setIsLoaded(true);
  };

  return (
    <div
      className={`relative overflow-hidden ${containerClassName}`}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        ...style,
      }}
    >
      {/* Shimmer Skeleton Placeholder while loading */}
      {!isLoaded && (
        <div
          className="shimmer-skeleton"
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 1,
            borderRadius: 'inherit',
          }}
        />
      )}

      {/* Next.js Image with smooth loading transition */}
      <Image
        src={imgSrc}
        alt={alt}
        className={className}
        style={{
          opacity: isLoaded ? 1 : 0,
          filter: isLoaded ? 'blur(0px)' : 'blur(6px)',
          transition: 'opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1), filter 0.5s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
          ...style,
        }}
        onLoad={handleLoad}
        onError={() => {
          if (timerRef.current) clearTimeout(timerRef.current);
          if (fallbackSrc) {
            setImgSrc(fallbackSrc);
          }
          setIsLoaded(true);
        }}
        {...rest}
      />
    </div>
  );
}
