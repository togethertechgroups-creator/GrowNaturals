import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { ProductCard } from '@/components/ui/ProductCard';
import { Sparkles, ArrowLeft } from 'lucide-react';

interface CategoryPageProps {
  params: { slug: string };
  searchParams?: { subcategory?: string };
}

export async function generateMetadata({ params }: CategoryPageProps) {
  const category = await prisma.category.findUnique({
    where: { slug: params.slug },
  });

  if (!category) return { title: 'Category | Grow Naturals' };

  return {
    title: `${category.name} — Botanical Luxury | Grow Naturals`,
    description: category.description || 'Discover luxury botanicals at Grow Naturals.',
  };
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const { slug } = params;
  const subcategorySlug = searchParams?.subcategory;

  const category = await prisma.category.findUnique({
    where: { slug },
    include: {
      subcategories: true,
    },
  });

  if (!category) {
    notFound();
  }

  const whereClause: any = {
    categoryId: category.id,
    status: 'ACTIVE',
  };

  if (subcategorySlug) {
    whereClause.subcategory = { slug: subcategorySlug };
  }

  const products = await prisma.product.findMany({
    where: whereClause,
    include: {
      category: true,
      subcategory: true,
    },
    orderBy: { rating: 'desc' },
  });

  const bannerImage = category.bannerImage || category.image || 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=1800&q=80';

  return (
    <div style={{ backgroundColor: 'var(--color-background)', minHeight: '90vh' }}>
      
      {/* Category Hero Banner */}
      <section
        style={{
          position: 'relative',
          padding: 'clamp(4rem, 8vw, 6.5rem) 0',
          backgroundColor: 'var(--color-primary-dark)',
          color: '#FFFFFF',
          overflow: 'hidden',
        }}
      >
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 1 }}>
          <Image
            src={bannerImage}
            alt={category.name}
            fill
            priority
            style={{ objectFit: 'cover', opacity: 0.3 }}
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
          <Link
            href="/products"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              color: '#B2C5BA',
              fontSize: '0.8125rem',
              marginBottom: '1.5rem',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              fontWeight: 500,
            }}
          >
            <ArrowLeft size={14} />
            <span>All Botanicals</span>
          </Link>

          <h1
            className="display-title"
            style={{
              color: '#FFFFFF',
              marginBottom: '1rem',
              maxWidth: '820px',
            }}
          >
            {category.name}
          </h1>

          {category.description && (
            <p
              style={{
                fontSize: '1.125rem',
                color: '#D8E3DC',
                maxWidth: '680px',
                lineHeight: 1.6,
                margin: 0,
                fontWeight: 300,
              }}
            >
              {category.description}
            </p>
          )}
        </div>
      </section>

      {/* Subcategory Navigation Pills */}
      {category.subcategories && category.subcategories.length > 0 && (
        <section style={{ backgroundColor: 'var(--color-surface)', borderBottom: '1px solid var(--color-border)' }}>
          <div className="container" style={{ padding: '1rem var(--container-padding)' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
              <span style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)', fontWeight: 600, marginRight: '8px' }}>
                Disciplines:
              </span>
              <Link
                href={`/category/${category.slug}`}
                style={{
                  padding: '6px 14px',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.8125rem',
                  fontWeight: !subcategorySlug ? 600 : 400,
                  backgroundColor: !subcategorySlug ? 'var(--color-primary)' : 'var(--color-surface-soft)',
                  color: !subcategorySlug ? '#FFFFFF' : 'var(--color-text-primary)',
                  transition: 'all var(--transition-fast)',
                }}
              >
                All {category.name}
              </Link>
              {category.subcategories.map((sub: any) => {
                const isActive = subcategorySlug === sub.slug;
                return (
                  <Link
                    key={sub.id}
                    href={`/category/${category.slug}?subcategory=${sub.slug}`}
                    style={{
                      padding: '6px 14px',
                      borderRadius: 'var(--radius-full)',
                      fontSize: '0.8125rem',
                      fontWeight: isActive ? 600 : 400,
                      backgroundColor: isActive ? 'var(--color-primary)' : 'var(--color-surface-soft)',
                      color: isActive ? '#FFFFFF' : 'var(--color-text-primary)',
                      transition: 'all var(--transition-fast)',
                    }}
                  >
                    {sub.name}
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Product Grid Section */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <span style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
              Showing <strong>{products.length}</strong> botanical items
            </span>
            <Link
              href="/quiz"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '0.8125rem',
                color: 'var(--color-accent)',
                fontWeight: 600,
              }}
            >
              <Sparkles size={14} />
              <span>Unsure? Take the 60s Finder Quiz</span>
            </Link>
          </div>

          {products.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem 1rem', backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-md)' }}>
              <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: 'var(--color-primary-dark)' }}>
                New seasonal cultivars arriving shortly in this category.
              </p>
              <Link href="/products" className="btn btn-primary btn-sm" style={{ marginTop: '1rem' }}>
                Browse Complete Catalog
              </Link>
            </div>
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '1.75rem',
              }}
            >
              {products.map((product: any) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

    </div>
  );
}
