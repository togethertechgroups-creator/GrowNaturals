import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface SectionHeadingProps {
  kicker?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  linkHref?: string;
  linkLabel?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  kicker,
  title,
  description,
  align = 'left',
  linkHref,
  linkLabel,
}) => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: align === 'center' ? 'column' : 'row',
        alignItems: align === 'center' ? 'center' : 'flex-end',
        justifyContent: 'space-between',
        textAlign: align,
        marginBottom: '2.5rem',
        gap: '1.5rem',
        flexWrap: 'wrap',
      }}
    >
      <div style={{ maxWidth: align === 'center' ? '700px' : '620px' }}>
        {kicker && (
          <span
            style={{
              display: 'inline-block',
              fontSize: '0.75rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              color: 'var(--color-accent)',
              marginBottom: '0.5rem',
            }}
          >
            {kicker}
          </span>
        )}
        <h2
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'var(--font-size-h2)',
            color: 'var(--color-primary-dark)',
            lineHeight: 1.2,
            marginBottom: description ? '0.75rem' : 0,
          }}
        >
          {title}
        </h2>
        {description && (
          <p style={{ fontSize: '1rem', color: 'var(--color-text-secondary)', lineHeight: 1.6, margin: 0 }}>
            {description}
          </p>
        )}
      </div>

      {linkHref && linkLabel && (
        <Link
          href={linkHref}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '0.875rem',
            fontWeight: 600,
            color: 'var(--color-primary)',
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
            paddingBottom: '4px',
            borderBottom: '2px solid var(--color-accent-gold)',
            transition: 'gap var(--transition-fast)',
          }}
        >
          <span>{linkLabel}</span>
          <ArrowRight size={15} />
        </Link>
      )}
    </div>
  );
};
