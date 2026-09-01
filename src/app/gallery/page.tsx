'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Sparkles, MessageCircle, ArrowRight } from 'lucide-react';

interface GalleryProject {
  id: string;
  title: string;
  category: string;
  location: string;
  image: string;
  description: string;
  highlights: string[];
}

const projects: GalleryProject[] = [
  {
    id: '1',
    title: 'The Magnolia Pavilion & Water Garden',
    category: 'Villa Estates',
    location: 'Whitefield, Bengaluru',
    image: 'https://images.unsplash.com/photo-1558904541-efa8c4a08931?auto=format&fit=crop&w=1200&q=80',
    description: 'An architectural 1.5-acre estate courtyard featuring specimen Ravenala palms, natural stone water cascades, and curated white orchids blooming on teakwood pergolas.',
    highlights: ['Specimen Travellers Palm Installation', 'Natural Basalt Step Steppers', 'Automated Micro-Drip System'],
  },
  {
    id: '2',
    title: 'Minimalist Penthouse Terrace Sanctuary',
    category: 'Terrace Sanctuaries',
    location: 'Worli Sea Face, Mumbai',
    image: 'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=1200&q=80',
    description: 'High-altitude coastal terrace garden engineered with wind-tolerant English Ivy living screens, fiberstone monolith pots, and mature Monstera Deliciosa.',
    highlights: ['Wind & Salt-Resistant Planting Palette', 'Ultralight Fiberstone Urns', 'Subtle Floor Night Uplighting'],
  },
  {
    id: '3',
    title: 'Botanical Atrium & Vertical Living Wall',
    category: 'Commercial Courtyards',
    location: 'Jubilee Hills, Hyderabad',
    image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=1200&q=80',
    description: 'A 24-foot double-height corporate headquarters atrium designed with 400+ air-purifying aroids, Philodendron Birkins, and cascading Epipremnum.',
    highlights: ['Multi-Tier Automated Hydroponic Wall', 'Smart Spectrum Growth Lights', 'Acoustic Leaf Dampening'],
  },
  {
    id: '4',
    title: 'Sunken Courtyard Japanese Zen Garden',
    category: 'Villa Estates',
    location: 'Alibaug Estate, Maharashtra',
    image: 'https://images.unsplash.com/photo-1598880940371-c756e015fea1?auto=format&fit=crop&w=1200&q=80',
    description: 'A tranquil contemplative courtyard pairing hand-carved stone basins with delicate Japanese Maples, black mondo grass, and aged terracotta pottery.',
    highlights: ['Specimen Bonsai & Sculpted Maples', 'Decomposed Granite Raked Pathways', 'Porous Terracotta Vessels'],
  },
  {
    id: '5',
    title: 'Emerald Sky Lounge & Balcony Oasis',
    category: 'Penthouse Balconies',
    location: 'Golf Course Road, Gurugram',
    image: 'https://images.unsplash.com/photo-1463320726281-696a485928c7?auto=format&fit=crop&w=1200&q=80',
    description: 'A modern wrap-around apartment balcony transformed with Fiddle Leaf Fig trees, scented Jasmine creepers, and modular teak deck planters.',
    highlights: ['Space-Optimized Vertical Trellises', 'Fragrant Arabian Jasmine Borders', 'Hidden Drainage Reservoirs'],
  },
  {
    id: '6',
    title: 'Restorative Villa Poolside Landscape',
    category: 'Villa Estates',
    location: 'Assagao, Goa',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1200&q=80',
    description: 'Lush tropical estate surrounding an infinity plunge pool with mature Plumeria alba, Areca palms, and native Goan ferns.',
    highlights: ['Fragrant Frangipani Canopy', 'Chlorine-Tolerant Native Ferns', 'Natural Lava Stone Planters'],
  },
];

export default function GalleryPage() {
  const [selectedFilter, setSelectedFilter] = useState('All Projects');
  const [activeProject, setActiveProject] = useState<GalleryProject | null>(null);

  const categories = ['All Projects', 'Villa Estates', 'Terrace Sanctuaries', 'Penthouse Balconies', 'Commercial Courtyards'];

  const filteredProjects =
    selectedFilter === 'All Projects'
      ? projects
      : projects.filter((p) => p.category === selectedFilter);

  return (
    <div style={{ backgroundColor: 'var(--color-background)', minHeight: '90vh', padding: 'clamp(2.5rem, 5vw, 4.5rem) 0' }}>
      <div className="container">
        
        {/* Page Header */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-accent)', fontWeight: 600 }}>
            Master Architectural Portfolio
          </span>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-h1)', color: 'var(--color-primary-dark)', marginTop: '0.25rem', marginBottom: '0.75rem' }}>
            Landscaping & Estate Showcase
          </h1>
          <p style={{ fontSize: '1.05rem', color: 'var(--color-text-secondary)', maxWidth: '640px', margin: '0 auto', lineHeight: 1.6 }}>
            Explore a curated selection of residential villa gardens, high-altitude terrace sanctuaries, and commercial atriums crafted by Grow Naturals.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '3rem' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedFilter(cat)}
              style={{
                padding: '0.55rem 1.25rem',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.875rem',
                fontWeight: selectedFilter === cat ? 600 : 400,
                backgroundColor: selectedFilter === cat ? 'var(--color-primary)' : 'var(--color-surface)',
                color: selectedFilter === cat ? '#FFFFFF' : 'var(--color-text-primary)',
                border: `1px solid ${selectedFilter === cat ? 'var(--color-primary)' : 'var(--color-border)'}`,
                transition: 'all var(--transition-fast)',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Gallery Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: '2rem',
            marginBottom: '4rem',
          }}
        >
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setActiveProject(project)}
              className="editorial-card"
              style={{
                cursor: 'pointer',
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ position: 'relative', height: '280px', backgroundColor: 'var(--color-surface-soft)' }}>
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  style={{ objectFit: 'cover' }}
                  className="product-card-img"
                />
                <div style={{ position: 'absolute', top: '12px', left: '12px' }}>
                  <span className="badge badge-dark">{project.category}</span>
                </div>
              </div>

              <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.78125rem', color: 'var(--color-accent)', marginBottom: '0.4rem' }}>
                    <MapPin size={13} />
                    <span>{project.location}</span>
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: 'var(--color-primary-dark)', marginBottom: '0.5rem' }}>
                    {project.title}
                  </h3>
                  <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', lineHeight: 1.5, margin: 0 }}>
                    {project.description}
                  </p>
                </div>

                <div style={{ paddingTop: '1rem', marginTop: '1rem', borderTop: '1px solid var(--color-border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--color-primary)' }}>
                    View Project Case Study →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox / Project Details Modal */}
        <AnimatePresence>
          {activeProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: 'var(--color-overlay)',
                zIndex: 'var(--z-modal, 300)' as unknown as number,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '1.5rem',
              }}
              onClick={() => setActiveProject(null)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                style={{
                  backgroundColor: 'var(--color-surface)',
                  width: '100%',
                  maxWidth: '780px',
                  maxHeight: '90vh',
                  borderRadius: 'var(--radius-lg)',
                  overflowY: 'auto',
                  boxShadow: 'var(--shadow-elevated)',
                  position: 'relative',
                }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Modal Close Button */}
                <button
                  onClick={() => setActiveProject(null)}
                  style={{
                    position: 'absolute',
                    top: '16px',
                    right: '16px',
                    zIndex: 10,
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--color-primary-dark)',
                    boxShadow: 'var(--shadow-subtle)',
                  }}
                >
                  <X size={18} />
                </button>

                <div style={{ position: 'relative', height: '360px', width: '100%' }}>
                  <Image src={activeProject.image} alt={activeProject.title} fill style={{ objectFit: 'cover' }} />
                </div>

                <div style={{ padding: '2rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.5rem' }}>
                    <span className="badge badge-accent">{activeProject.category}</span>
                    <span style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <MapPin size={13} /> {activeProject.location}
                    </span>
                  </div>

                  <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', color: 'var(--color-primary-dark)', marginBottom: '1rem' }}>
                    {activeProject.title}
                  </h2>

                  <p style={{ fontSize: '1rem', color: 'var(--color-text-secondary)', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                    {activeProject.description}
                  </p>

                  <h4 style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-primary-dark)', marginBottom: '0.75rem' }}>
                    Architectural Specifications & Elements:
                  </h4>
                  <ul style={{ paddingLeft: '1.25rem', marginBottom: '2rem', color: 'var(--color-text-secondary)', fontSize: '0.925rem', lineHeight: 1.6 }}>
                    {activeProject.highlights.map((h, idx) => (
                      <li key={idx}>{h}</li>
                    ))}
                  </ul>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                    <Link
                      href="https://wa.me/919876543210?text=Hi%20Grow%20Naturals,%20I%20am%20interested%20in%20a%20project%20similar%20to%20your%20portfolio."
                      target="_blank"
                      className="btn btn-primary btn-sm"
                      style={{ gap: '6px' }}
                    >
                      <MessageCircle size={15} />
                      <span>Consult with Master Architect</span>
                    </Link>
                    <button onClick={() => setActiveProject(null)} className="btn btn-ghost btn-sm">
                      Close Preview
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
