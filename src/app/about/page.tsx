import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Leaf, Award, HeartHandshake, Sparkles, ShieldCheck, ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'About Grow Naturals — Botanical Heritage & Philosophy',
  description:
    'Discover the story behind Grow Naturals: elevating botanical nursery curation, artisanal terracotta pottery, and bespoke landscape architecture.',
};

export default function AboutPage() {
  return (
    <div style={{ backgroundColor: 'var(--color-background)', minHeight: '90vh' }}>
      
      {/* Hero Section */}
      <section
        style={{
          position: 'relative',
          padding: 'clamp(4.5rem, 8vw, 7rem) 0',
          backgroundColor: 'var(--color-primary-dark)',
          color: '#FFFFFF',
          overflow: 'hidden',
        }}
      >
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 1 }}>
          <Image
            src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=2000&q=80"
            alt="Grow Naturals Nursery Sanctuary"
            fill
            priority
            style={{ objectFit: 'cover', opacity: 0.35 }}
          />
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'linear-gradient(135deg, rgba(13,40,24,0.92) 0%, rgba(27,67,50,0.7) 100%)',
            }}
          />
        </div>

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <span style={{ fontSize: '0.8125rem', textTransform: 'uppercase', letterSpacing: '0.14em', color: 'var(--color-accent-gold)', fontWeight: 600, display: 'block', marginBottom: '1rem' }}>
            Our Heritage & Philosophy
          </span>
          <h1 className="display-title" style={{ color: '#FFFFFF', maxWidth: '840px', marginBottom: '1.5rem' }}>
            Rooted in Nature. Sculpted for Architectural Living.
          </h1>
          <p style={{ fontSize: '1.15rem', color: '#D8E3DC', maxWidth: '680px', lineHeight: 1.65, fontWeight: 300 }}>
            Grow Naturals was founded on a singular conviction: plants are not mere decorative accessories — they are living architectural masterpieces that ground our modern sanctuaries in tranquility.
          </p>
        </div>
      </section>

      {/* Brand Narrative Section */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'clamp(2rem, 5vw, 4.5rem)', alignItems: 'center' }}>
            <div>
              <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-accent)', fontWeight: 600 }}>
                The Nursery Craft
              </span>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-h2)', color: 'var(--color-primary-dark)', margin: '0.5rem 0 1.25rem 0', lineHeight: 1.2 }}>
                Where Botanical Science Meets Editorial Refinement.
              </h2>
              <p style={{ fontSize: '1.05rem', color: 'var(--color-text-secondary)', lineHeight: 1.7, marginBottom: '1.25rem' }}>
                Every flowering orchid, specimen tree, and tropical aroid at Grow Naturals begins its journey in our climate-controlled mother nursery. Acclimatized under the watchful eye of third-generation master botanists, our plants develop robust root architectures and resilient foliage before they ever leave our grounds.
              </p>
              <p style={{ fontSize: '1.05rem', color: 'var(--color-text-secondary)', lineHeight: 1.7, marginBottom: '2rem' }}>
                We pair these living treasures with hand-thrown porous terracotta from artisan potteries across India and sleek architectural fiberstone urns, creating cohesive aesthetic statements for discerning residences.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', borderTop: '1px solid var(--color-border-light)', paddingTop: '1.5rem' }}>
                <div>
                  <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', color: 'var(--color-primary)', margin: 0 }}>100%</h4>
                  <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)', margin: 0 }}>Organic Bio-Active Soils</p>
                </div>
                <div>
                  <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', color: 'var(--color-primary)', margin: 0 }}>14 Days</h4>
                  <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)', margin: 0 }}>Transit Health Guarantee</p>
                </div>
              </div>
            </div>

            <div style={{ position: 'relative', height: '480px', borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-card)' }}>
              <Image
                src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=1200&q=80"
                alt="Grow Naturals Orchid Greenhouse"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: 'cover' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Pillars */}
      <section className="section" style={{ backgroundColor: 'var(--color-surface)' }}>
        <div className="container">
          <SectionHeading
            kicker="Our Tenets"
            title="The Grow Naturals Distinction"
            align="center"
          />

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            
            <div style={{ padding: '2rem', backgroundColor: 'var(--color-background)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border-light)' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'var(--color-primary-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)', marginBottom: '1.25rem' }}>
                <Leaf size={24} />
              </div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: 'var(--color-primary-dark)', marginBottom: '0.5rem' }}>
                Acclimatized Vitality
              </h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', lineHeight: 1.6, margin: 0 }}>
                We never ship green-stemmed saplings freshly moved from overseas shade houses. Our specimens are hardened to indoor and urban environments to guarantee zero leaf drop.
              </p>
            </div>

            <div style={{ padding: '2rem', backgroundColor: 'var(--color-background)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border-light)' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'var(--color-accent-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-accent)', marginBottom: '1.25rem' }}>
                <Award size={24} />
              </div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: 'var(--color-primary-dark)', marginBottom: '0.5rem' }}>
                Artisanal Pottery
              </h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', lineHeight: 1.6, margin: 0 }}>
                Partnering directly with master clay artisans to create breathable, ribbed terracotta and stoneware planters that protect root respiration and enhance room ambiance.
              </p>
            </div>

            <div style={{ padding: '2rem', backgroundColor: 'var(--color-background)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border-light)' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'rgba(212, 139, 56, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-accent-gold)', marginBottom: '1.25rem' }}>
                <Sparkles size={24} />
              </div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: 'var(--color-primary-dark)', marginBottom: '0.5rem' }}>
                Intelligent Plant Care
              </h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', lineHeight: 1.6, margin: 0 }}>
                Through our flagship AI Plant Doctor and Plant Quiz, we empower every plant lover with instant horticultural diagnostics, personalized schedules, and organic elixirs.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Invitation CTA */}
      <section className="section" style={{ backgroundColor: 'var(--color-surface-dark)', color: '#FFFFFF', textAlign: 'center' }}>
        <div className="container-narrow">
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-h2)', color: '#FFFFFF', marginBottom: '1rem' }}>
            Bring Living Luxury into Your Sanctuary.
          </h2>
          <p style={{ fontSize: '1.1rem', color: '#D8E3DC', maxWidth: '580px', margin: '0 auto 2.5rem auto', lineHeight: 1.6 }}>
            Explore our curated catalog of rare blooming orchids, architectural pottery, and specimen foliage with complimentary nursery delivery.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <Link href="/products" className="btn btn-accent btn-lg">
              <span>Shop All Botanicals</span>
              <ArrowRight size={18} />
            </Link>
            <Link href="/quiz" className="btn btn-outline-white btn-lg">
              <span>Take The Plant Quiz</span>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
