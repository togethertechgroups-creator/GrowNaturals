'use client';

import React, { useEffect, useRef } from 'react';

interface ScrollReplayVideoProps extends React.VideoHTMLAttributes<HTMLVideoElement> {
  src: string;
  className?: string;
  style?: React.CSSProperties;
}

export function ScrollReplayVideo({ src, className, style, ...props }: ScrollReplayVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let wasIntersecting = false;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Reset to frame 0 and play every time it enters the viewport
            video.currentTime = 0;
            const playPromise = video.play();
            if (playPromise !== undefined) {
              playPromise.catch(() => {
                // Ignore silent autoplay policies
              });
            }
            wasIntersecting = true;
          } else if (wasIntersecting) {
            video.pause();
            wasIntersecting = false;
          }
        });
      },
      {
        threshold: 0.2, // Triggers when 20% of the video comes into view
      }
    );

    observer.observe(video);

    return () => {
      observer.disconnect();
    };
  }, [src]);

  return (
    <video
      ref={videoRef}
      src={src}
      autoPlay
      loop
      muted
      playsInline
      className={className}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        display: 'block',
        ...style,
      }}
      {...props}
    />
  );
}
