'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Rotate3d, Sparkles, ArrowRight } from 'lucide-react';

interface ModelViewer3DProps {
  src: string;
  alt: string;
  title: string;
  subtitle: string;
  badge: string;
  href: string;
  poster?: string;
  accentColor?: string;
  bgGradient?: string;
  glowColor?: string;
  disableRouting?: boolean;
}

declare global {
  namespace React.JSX {
    interface IntrinsicElements {
      'model-viewer': React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & {
          src?: string;
          alt?: string;
          poster?: string;
          'auto-rotate'?: boolean | string;
          'camera-controls'?: boolean | string;
          'shadow-intensity'?: string | number;
          'shadow-softness'?: string | number;
          exposure?: string | number;
          loading?: 'auto' | 'lazy' | 'eager';
          reveal?: 'auto' | 'interaction' | 'manual';
          ar?: boolean | string;
          'ar-modes'?: string;
          'touch-action'?: string;
          style?: React.CSSProperties;
          children?: React.ReactNode;
        },
        HTMLElement
      >;
    }
  }
  namespace JSX {
    interface IntrinsicElements {
      'model-viewer': any;
    }
  }
}

export const ModelViewer3D: React.FC<ModelViewer3DProps> = ({
  src,
  alt,
  title,
  subtitle,
  badge,
  href,
  poster,
  accentColor = '#C86D51',
  bgGradient,
  glowColor,
  disableRouting = false,
}) => {
  const [modelLoaded, setModelLoaded] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const resolvedHref = !href || href === '#' ? '/category/flowers' : href;
  const isLinkDisabled = disableRouting;

  // Script injection to guarantee model-viewer web component is registered
  useEffect(() => {
    if (typeof window !== 'undefined') {
      if (!customElements.get('model-viewer')) {
        const script = document.createElement('script');
        script.type = 'module';
        script.src = 'https://ajax.googleapis.com/ajax/libs/model-viewer/3.5.0/model-viewer.min.js';
        document.head.appendChild(script);
      }
    }
  }, []);

  const defaultPoster =
    accentColor === '#C86D51'
      ? 'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=800&q=80'
      : 'https://images.unsplash.com/photo-1603436326446-74e2d65f3a68?auto=format&fit=crop&w=800&q=80';

  const finalPoster = poster || defaultPoster;

  // Rich botanical color themes
  const defaultGradient =
    accentColor === '#C86D51'
      ? 'linear-gradient(135deg, #FFF0EC 0%, #FBE0D6 45%, #F0B8A8 100%)'
      : 'linear-gradient(135deg, #EEF8F2 0%, #CEEBD9 45%, #9CD4B2 100%)';

  const defaultGlow = accentColor === '#C86D51' ? 'rgba(200, 109, 81, 0.4)' : 'rgba(27, 67, 50, 0.4)';

  const finalGradient = bgGradient || defaultGradient;
  const finalGlow = glowColor || defaultGlow;
  const isTransparent = bgGradient === 'transparent' || finalGradient === 'transparent';

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        minHeight: '530px',
        borderRadius: isTransparent ? '24px' : '36px',
        background: isTransparent ? 'transparent' : finalGradient,
        border: isTransparent ? 'none' : '1.5px solid rgba(255, 255, 255, 0.6)',
        overflow: 'hidden',
        boxShadow: isTransparent ? 'none' : '0 20px 48px -12px rgba(13, 40, 24, 0.15)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      {/* Vibrant Radial Ambient Glow behind 3D Model */}
      {!isTransparent && (
        <div
          style={{
            position: 'absolute',
            top: '38%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '340px',
            height: '340px',
            borderRadius: '50%',
            background: `radial-gradient(circle, ${finalGlow} 0%, transparent 75%)`,
            filter: 'blur(35px)',
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />
      )}

      {/* Top Floating Glassmorphic Badge */}
      <div
        style={{
          position: 'absolute',
          top: '20px',
          left: '20px',
          zIndex: 10,
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(12px)',
          padding: '0.5rem 1rem',
          borderRadius: '999px',
          boxShadow: '0 6px 20px rgba(0, 0, 0, 0.08)',
          border: '1px solid rgba(255, 255, 255, 0.8)',
        }}
      >
        <Rotate3d size={16} color={accentColor} />
        <span style={{ fontSize: '0.8125rem', fontWeight: 800, color: '#0D2818' }}>
          {badge}
        </span>
        <span
          style={{
            backgroundColor: accentColor === '#C86D51' ? '#F8ECE7' : '#EAF4EE',
            color: accentColor,
            fontSize: '0.625rem',
            fontWeight: 800,
            padding: '3px 8px',
            borderRadius: '6px',
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
          }}
        >
          3D SPECIMEN
        </span>
      </div>

      {/* Interactive 3D Model Viewer Canvas + Instant Fallback Poster */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          zIndex: 1,
        }}
      >
        {/* @ts-ignore - model-viewer custom web component */}
        <model-viewer
          src={src}
          alt={alt}
          poster={finalPoster}
          loading="lazy"
          reveal="auto"
          auto-rotate
          rotation-per-second="28deg"
          camera-controls
          disable-zoom
          touch-action="pan-y"
          shadow-intensity="1.5"
          exposure="1.2"
          shadow-softness="0.7"
          interaction-prompt="none"
          environment-image="neutral"
          ar
          ar-modes="webxr scene-viewer quick-look"
          onLoad={() => setModelLoaded(true)}
          onProgress={(e: any) => {
            if (e.detail?.totalProgress) {
              setLoadingProgress(Math.round(e.detail.totalProgress * 100));
            }
          }}
          style={{
            width: '100%',
            height: '100%',
            backgroundColor: 'transparent',
            ['--poster-color' as any]: 'transparent',
          }}
        >
          {/* Instant High-Res Botanical Poster Image inside Slot */}
          <div
            slot="poster"
            style={{
              position: 'relative',
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'opacity 0.4s ease',
            }}
          >
            <img
              src={finalPoster}
              alt={alt}
              style={{
                width: '75%',
                height: '75%',
                objectFit: 'contain',
                filter: 'drop-shadow(0 15px 30px rgba(0, 0, 0, 0.15))',
                transition: 'transform 0.4s ease',
              }}
            />
          </div>
        </model-viewer>
      </div>

      {/* Bottom Content Overlay Bar */}
      <div
        style={{
          position: 'relative',
          zIndex: 5,
          marginTop: 'auto',
          padding: '2rem 1.75rem 1.5rem 1.75rem',
          background: 'linear-gradient(to top, rgba(13, 40, 24, 0.95) 0%, rgba(13, 40, 24, 0.68) 60%, transparent 100%)',
          color: '#FFFFFF',
          borderBottomLeftRadius: '34px',
          borderBottomRightRadius: '34px',
        }}
      >
        <span
          style={{
            fontSize: '0.725rem',
            textTransform: 'uppercase',
            letterSpacing: '0.12em',
            color: '#F4A261',
            fontWeight: 700,
            display: 'block',
            marginBottom: '0.35rem',
          }}
        >
          {subtitle}
        </span>
        <h3
          style={{
            fontFamily: 'var(--font-mitshuka), var(--font-serif)',
            fontSize: '1.45rem',
            fontWeight: 700,
            color: '#FFFFFF',
            margin: '0 0 0.5rem 0',
            lineHeight: 1.2,
          }}
        >
          {title}
        </h3>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '1.15rem' }}>
          <span style={{ fontSize: '0.75rem', color: '#DCE4E0', display: 'flex', alignItems: 'center', gap: '5px', fontWeight: 600 }}>
            <Sparkles size={14} color="#F4A261" />{' '}
            {modelLoaded
              ? 'Drag to Rotate 360°'
              : loadingProgress > 0 && loadingProgress < 100
              ? `Loading 3D Specimen (${loadingProgress}%)`
              : '3D Interactive Specimen'}
          </span>

          {isLinkDisabled ? (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
              style={{
                backgroundColor: '#FFFFFF',
                color: '#0D2818',
                padding: '0.55rem 1.15rem',
                borderRadius: '999px',
                fontSize: '0.8125rem',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                boxShadow: '0 4px 16px rgba(0,0,0,0.25)',
                border: 'none',
                cursor: 'default',
              }}
            >
              <span>Explore Collection</span>
              <ArrowRight size={14} />
            </button>
          ) : (
            <Link
              href={resolvedHref}
              style={{
                backgroundColor: '#FFFFFF',
                color: '#0D2818',
                padding: '0.55rem 1.15rem',
                borderRadius: '999px',
                fontSize: '0.8125rem',
                fontWeight: 700,
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                boxShadow: '0 4px 16px rgba(0,0,0,0.25)',
                transition: 'all 200ms ease',
              }}
            >
              <span>Explore Collection</span>
              <ArrowRight size={14} />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};
