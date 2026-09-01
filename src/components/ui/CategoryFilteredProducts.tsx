'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, ChevronDown, ChevronRight, X, ArrowLeft, Star, Heart, Check, ShoppingBag } from 'lucide-react';
import { Product } from '@/types';
import { useWishlist } from '@/context/WishlistContext';
import { useCart } from '@/context/CartContext';

export interface FilterableProduct extends Product {
  categorySlug: string;
  vegetableType?: string;
  daysToHarvest?: string;
  flowerFilter?: string;
  containerType?: string;
  growingSeason?: string;
  growthPattern?: string;
  sowingTime?: string;
  whereToGrow?: string;
  specialFilter?: string;
  availability?: 'In Stock' | 'Pre-Order';
}

const CATALOG_DATA: FilterableProduct[] = [
  // SEEDS & SPROUTING (Matching Ugaoo Screenshot Reference)
  {
    id: 'seed-1',
    name: 'Fenugreek Seeds (Methi)',
    slug: 'fenugreek-seeds-methi',
    description: 'Aromatic, fast-growing fenugreek seeds ideal for balcony pots and healthy cooking.',
    sku: 'SEED-FENUGREEK-01',
    price: 99,
    mrp: 145,
    discount: 31,
    stock: 60,
    status: 'ACTIVE',
    rating: 4.8,
    reviewCount: 10,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    petFriendly: true,
    images: JSON.stringify(['https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=800&q=80']),
    categoryId: 'seeds',
    categorySlug: 'seeds',
    vegetableType: 'Leafy Veggies',
    daysToHarvest: '30-45 Days',
    containerType: 'Grow In Pots-Containers',
    growingSeason: 'All Season',
    growthPattern: 'Compact Leafy',
    sowingTime: 'Year Round',
    whereToGrow: 'Balcony Container',
    specialFilter: 'For Beginners',
    availability: 'In Stock',
  },
  {
    id: 'seed-2',
    name: 'Capsicum Seeds',
    slug: 'capsicum-seeds',
    description: 'High-germination sweet bell pepper capsicum seeds for lush garden harvests.',
    sku: 'SEED-CAPSICUM-02',
    price: 99,
    mrp: 145,
    discount: 31,
    stock: 50,
    status: 'ACTIVE',
    rating: 4.47,
    reviewCount: 19,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    petFriendly: true,
    images: JSON.stringify(['https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=800&q=80']),
    categoryId: 'seeds',
    categorySlug: 'seeds',
    vegetableType: 'Exotic Veggies',
    daysToHarvest: '60-75 Days',
    containerType: 'Grow In Pots-Containers',
    growingSeason: 'Warm Season',
    growthPattern: 'Bushy',
    sowingTime: 'Feb - May',
    whereToGrow: 'Full Sun',
    specialFilter: 'Exotic Veggies',
    availability: 'In Stock',
  },
  {
    id: 'seed-3',
    name: 'Zinnia Lilliput Mix Seeds',
    slug: 'zinnia-lilliput-mix-seeds',
    description: 'Vibrant pom-pom miniature zinnia flower seeds in assorted bright summer colors.',
    sku: 'SEED-ZINNIA-03',
    price: 99,
    mrp: 155,
    discount: 36,
    stock: 45,
    status: 'ACTIVE',
    rating: 4.95,
    reviewCount: 21,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    petFriendly: true,
    images: JSON.stringify(['https://images.unsplash.com/photo-1592417817098-8f3d6ef23a85?auto=format&fit=crop&w=800&q=80']),
    categoryId: 'seeds',
    categorySlug: 'seeds',
    flowerFilter: 'Seasonal Blooms',
    containerType: 'Grow In Pots-Containers',
    growingSeason: 'Summer / Monsoon',
    growthPattern: 'Bushy',
    sowingTime: 'Feb - Oct',
    whereToGrow: 'Outdoor Sun',
    specialFilter: 'Easy Growing',
    availability: 'In Stock',
  },
  {
    id: 'seed-4',
    name: 'Dianthus Mix Seeds',
    slug: 'dianthus-mix-seeds',
    description: 'Fragrant sweet william dianthus flower mix for borders, windowboxes, and pots.',
    sku: 'SEED-DIANTHUS-04',
    price: 99,
    mrp: 155,
    discount: 36,
    stock: 40,
    status: 'ACTIVE',
    rating: 4.9,
    reviewCount: 18,
    isFeatured: true,
    isBestSeller: false,
    isNewArrival: true,
    petFriendly: true,
    images: JSON.stringify(['https://images.unsplash.com/photo-1597848212624-a19eb35d2651?auto=format&fit=crop&w=800&q=80']),
    categoryId: 'seeds',
    categorySlug: 'seeds',
    flowerFilter: 'Fragrant Blooms',
    containerType: 'Grow In Pots-Containers',
    growingSeason: 'Cool Season',
    growthPattern: 'Compact',
    sowingTime: 'Sep - Mar',
    whereToGrow: 'Patio & Balcony',
    specialFilter: 'For Beginners',
    availability: 'In Stock',
  },
  {
    id: 'seed-5',
    name: 'Broccoli Seeds',
    slug: 'broccoli-seeds',
    description: 'Nutrient-rich green calabrese broccoli seeds for terrace organic farming.',
    sku: 'SEED-BROCCOLI-05',
    price: 119,
    mrp: 175,
    discount: 32,
    stock: 35,
    status: 'ACTIVE',
    rating: 4.67,
    reviewCount: 12,
    isFeatured: false,
    isBestSeller: true,
    isNewArrival: false,
    petFriendly: true,
    images: JSON.stringify(['https://images.unsplash.com/photo-1584270354949-c26b0d5b4a0c?auto=format&fit=crop&w=800&q=80']),
    categoryId: 'seeds',
    categorySlug: 'seeds',
    vegetableType: 'Exotic Veggies',
    daysToHarvest: '70-85 Days',
    containerType: 'Grow In Pots-Containers',
    growingSeason: 'Winter Season',
    growthPattern: 'Upright Head',
    sowingTime: 'Oct - Jan',
    whereToGrow: 'Terrace Beds',
    specialFilter: 'Exotic Veggies',
    availability: 'In Stock',
  },
  {
    id: 'seed-6',
    name: 'Dahlia Seeds',
    slug: 'dahlia-seeds',
    description: 'Double dwarf dahlia flower seeds producing showstopping layered blooms.',
    sku: 'SEED-DAHLIA-06',
    price: 99,
    mrp: 155,
    discount: 36,
    stock: 55,
    status: 'ACTIVE',
    rating: 4.71,
    reviewCount: 21,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    petFriendly: true,
    images: JSON.stringify(['https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80']),
    categoryId: 'seeds',
    categorySlug: 'seeds',
    flowerFilter: 'Seasonal Blooms',
    containerType: 'Grow In Pots-Containers',
    growingSeason: 'Winter / Spring',
    growthPattern: 'Upright',
    sowingTime: 'Sep - Dec',
    whereToGrow: 'Garden Beds',
    specialFilter: 'Easy Growing',
    availability: 'In Stock',
  },
  {
    id: 'seed-7',
    name: 'Cosmos Mix Seeds',
    slug: 'cosmos-mix-seeds',
    description: 'Feathery foliage with daisy-like pink, white, and magenta petals.',
    sku: 'SEED-COSMOS-07',
    price: 99,
    mrp: 155,
    discount: 36,
    stock: 60,
    status: 'ACTIVE',
    rating: 5.0,
    reviewCount: 13,
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: true,
    petFriendly: true,
    images: JSON.stringify(['https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=800&q=80']),
    categoryId: 'seeds',
    categorySlug: 'seeds',
    flowerFilter: 'Seasonal Blooms',
    containerType: 'Grow In Pots-Containers',
    growingSeason: 'All Season',
    growthPattern: 'Tall Airy',
    sowingTime: 'Year Round',
    whereToGrow: 'Outdoor Sun',
    specialFilter: 'For Beginners',
    availability: 'In Stock',
  },
  {
    id: 'seed-8',
    name: 'Lettuce Iceberg Seeds (Radichetta)',
    slug: 'lettuce-iceberg-seeds',
    description: 'Crisp, crunchy heirloom salad green lettuce seeds for fresh kitchen harvests.',
    sku: 'SEED-LETTUCE-08',
    price: 119,
    mrp: 175,
    discount: 32,
    stock: 45,
    status: 'ACTIVE',
    rating: 4.8,
    reviewCount: 15,
    isFeatured: false,
    isBestSeller: true,
    isNewArrival: false,
    petFriendly: true,
    images: JSON.stringify(['https://images.unsplash.com/photo-1608686207856-001b95cf60ca?auto=format&fit=crop&w=800&q=80']),
    categoryId: 'seeds',
    categorySlug: 'seeds',
    vegetableType: 'Leafy Veggies',
    daysToHarvest: '45-60 Days',
    containerType: 'Grow In Pots-Containers',
    growingSeason: 'Cool Season',
    growthPattern: 'Head Rosette',
    sowingTime: 'Oct - Feb',
    whereToGrow: 'Kitchen Windowsill',
    specialFilter: 'Easy Growing',
    availability: 'In Stock',
  },

  // INDOOR PLANTS
  {
    id: 'plant-1',
    name: 'Fiddle Leaf Fig Tree (Ficus Lyrata)',
    slug: 'fiddle-leaf-fig-tree',
    description: 'Statuesque architectural indoor statement tree featuring large violin-shaped leaves.',
    sku: 'PLANT-FLF-01',
    price: 3499,
    mrp: 4499,
    discount: 22,
    stock: 15,
    status: 'ACTIVE',
    rating: 4.9,
    reviewCount: 48,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    petFriendly: false,
    images: JSON.stringify(['https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=800&q=80']),
    categoryId: 'plants',
    categorySlug: 'plants',
    containerType: 'Floor Ceramic Planter',
    whereToGrow: 'Living Room Bright Light',
    specialFilter: 'Architectural Specimen',
    availability: 'In Stock',
  },
  {
    id: 'plant-2',
    name: 'Monstera Deliciosa (Swiss Cheese Plant)',
    slug: 'monstera-deliciosa',
    description: 'Iconic tropical split-leaf philodendron that purifies air and creates dramatic silhouettes.',
    sku: 'PLANT-MON-02',
    price: 1999,
    mrp: 2699,
    discount: 25,
    stock: 20,
    status: 'ACTIVE',
    rating: 4.8,
    reviewCount: 62,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    petFriendly: false,
    images: JSON.stringify(['https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=800&q=80']),
    categoryId: 'plants',
    categorySlug: 'plants',
    containerType: 'Grow In Pots-Containers',
    whereToGrow: 'Filtered Sun Corner',
    specialFilter: 'For Beginners',
    availability: 'In Stock',
  },
  {
    id: 'plant-3',
    name: 'Snake Plant Laurentii (Sansevieria)',
    slug: 'snake-plant-laurentii',
    description: 'Ultra-resilient air purifying plant with gold-striped sword leaves.',
    sku: 'PLANT-SNK-03',
    price: 799,
    mrp: 1199,
    discount: 33,
    stock: 45,
    status: 'ACTIVE',
    rating: 4.92,
    reviewCount: 88,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    petFriendly: true,
    images: JSON.stringify(['https://images.unsplash.com/photo-1599598425947-2206863be01e?auto=format&fit=crop&w=800&q=80']),
    categoryId: 'plants',
    categorySlug: 'plants',
    containerType: 'Grow In Pots-Containers',
    whereToGrow: 'Bedroom / Low Light',
    specialFilter: 'Easy Growing',
    availability: 'In Stock',
  },
  {
    id: 'plant-4',
    name: 'Peace Lily Bloom (Spathiphyllum)',
    slug: 'peace-lily-bloom',
    description: 'Elegant white spalled blooms with dark green glossy leaves.',
    sku: 'PLANT-PL-04',
    price: 899,
    mrp: 1299,
    discount: 30,
    stock: 30,
    status: 'ACTIVE',
    rating: 4.85,
    reviewCount: 41,
    isFeatured: true,
    isBestSeller: false,
    isNewArrival: true,
    petFriendly: false,
    images: JSON.stringify(['https://images.unsplash.com/photo-1593691509543-c55fb32e7355?auto=format&fit=crop&w=800&q=80']),
    categoryId: 'plants',
    categorySlug: 'plants',
    containerType: 'Grow In Pots-Containers',
    whereToGrow: 'Office Desk',
    specialFilter: 'For Beginners',
    availability: 'In Stock',
  },

  // FLOWERS & FLORA
  {
    id: 'flower-1',
    name: 'Phalaenopsis Royal Orchid Cascade',
    slug: 'phalaenopsis-royal-orchid',
    description: 'Double-stemmed royal cascading white orchid adorned with delicate blush veins.',
    sku: 'FLW-ORCHID-01',
    price: 2899,
    mrp: 3599,
    discount: 19,
    stock: 12,
    status: 'ACTIVE',
    rating: 5.0,
    reviewCount: 36,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: true,
    petFriendly: true,
    images: JSON.stringify(['https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=800&q=80']),
    categoryId: 'flowers',
    categorySlug: 'flowers',
    flowerFilter: 'Exotic Orchids',
    containerType: 'Glazed Ceramic',
    specialFilter: 'Exotic Veggies',
    availability: 'In Stock',
  },
  {
    id: 'flower-2',
    name: 'Scarlet Flamingo Anthurium Bloom',
    slug: 'scarlet-flamingo-anthurium',
    description: 'Vibrant glossy red heart-shaped spathes flowering continuously throughout the year.',
    sku: 'FLW-ANTH-02',
    price: 1499,
    mrp: 1999,
    discount: 25,
    stock: 22,
    status: 'ACTIVE',
    rating: 4.88,
    reviewCount: 27,
    isFeatured: true,
    isBestSeller: false,
    isNewArrival: true,
    petFriendly: false,
    images: JSON.stringify(['https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80']),
    categoryId: 'flowers',
    categorySlug: 'flowers',
    flowerFilter: 'Indoor Flowering',
    containerType: 'Terracotta Vessel',
    specialFilter: 'Easy Growing',
    availability: 'In Stock',
  },

  // POTS & PLANTERS
  {
    id: 'pot-1',
    name: 'Hand-Thrown Tuscan Terracotta Planter',
    slug: 'tuscan-terracotta-planter',
    description: 'Artisanal porous Italian terracotta planter crafted from high-fired natural clay.',
    sku: 'POT-TUSCAN-01',
    price: 1599,
    mrp: 2199,
    discount: 27,
    stock: 25,
    status: 'ACTIVE',
    rating: 4.9,
    reviewCount: 29,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    petFriendly: true,
    images: JSON.stringify(['https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=800&q=80']),
    categoryId: 'pots',
    categorySlug: 'pots',
    containerType: 'Artisanal Terracotta',
    specialFilter: 'Weather Resistant',
    availability: 'In Stock',
  },
  {
    id: 'pot-2',
    name: 'Artisanal Glazed Ceramic Pot (Sage Green)',
    slug: 'glazed-ceramic-pot-sage',
    description: 'Minimalist stoneware ceramic pot with organic matte sage green finish and matching drainage saucer.',
    sku: 'POT-CERAMIC-02',
    price: 1299,
    mrp: 1799,
    discount: 27,
    stock: 30,
    status: 'ACTIVE',
    rating: 4.82,
    reviewCount: 31,
    isFeatured: true,
    isBestSeller: false,
    isNewArrival: true,
    petFriendly: true,
    images: JSON.stringify(['https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80']),
    categoryId: 'pots',
    categorySlug: 'pots',
    containerType: 'Glazed Ceramic',
    specialFilter: 'For Beginners',
    availability: 'In Stock',
  },

  // SOILS & MEDIA
  {
    id: 'soil-1',
    name: 'Premium Organic Potting Soil Mix (10kg)',
    slug: 'organic-potting-soil-10kg',
    description: 'Enriched humus potting mix loaded with bio-nutrients, perlite, and neem cake.',
    sku: 'SOIL-ORG-10KG',
    price: 499,
    mrp: 699,
    discount: 28,
    stock: 100,
    status: 'ACTIVE',
    rating: 4.89,
    reviewCount: 75,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    petFriendly: true,
    images: JSON.stringify(['https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=800&q=80']),
    categoryId: 'soils',
    categorySlug: 'soils',
    specialFilter: 'Easy Growing',
    availability: 'In Stock',
  },
  {
    id: 'soil-2',
    name: 'Compressed Coco Peat Block (5kg)',
    slug: 'compressed-coco-peat-5kg',
    description: 'Expands to 75 liters of high moisture-retaining organic coconut husk substrate.',
    sku: 'SOIL-COCO-5KG',
    price: 299,
    mrp: 450,
    discount: 33,
    stock: 120,
    status: 'ACTIVE',
    rating: 4.95,
    reviewCount: 110,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    petFriendly: true,
    images: JSON.stringify(['https://images.unsplash.com/photo-1628352081506-83c43123ed6d?auto=format&fit=crop&w=800&q=80']),
    categoryId: 'soils',
    categorySlug: 'soils',
    specialFilter: 'For Beginners',
    availability: 'In Stock',
  },

  // FERTILISERS & FOOD
  {
    id: 'fert-1',
    name: 'Bio-Elixir Organic Liquid Fertilizer (500ml)',
    slug: 'bio-elixir-liquid-fertilizer',
    description: 'Concentrated cold-pressed seaweed & kelp foliage spray for fast leaf growth.',
    sku: 'FERT-BIO-500ML',
    price: 399,
    mrp: 599,
    discount: 33,
    stock: 50,
    status: 'ACTIVE',
    rating: 4.9,
    reviewCount: 64,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    petFriendly: true,
    images: JSON.stringify(['https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=800&q=80']),
    categoryId: 'fertilizers',
    categorySlug: 'fertilizers',
    specialFilter: 'Easy Growing',
    availability: 'In Stock',
  },

  // TOOLS & CARE
  {
    id: 'tool-1',
    name: 'Ergonomic Japanese Steel Pruning Shears',
    slug: 'japanese-steel-pruning-shears',
    description: 'Precision bypass pruners forged from high-carbon Japanese steel.',
    sku: 'TOOL-SHEARS-01',
    price: 899,
    mrp: 1299,
    discount: 30,
    stock: 38,
    status: 'ACTIVE',
    rating: 4.95,
    reviewCount: 38,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    petFriendly: true,
    images: JSON.stringify(['https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=800&q=80']),
    categoryId: 'tools',
    categorySlug: 'tools',
    specialFilter: 'For Beginners',
    availability: 'In Stock',
  },
  {
    id: 'tool-2',
    name: 'Vintage Solid Brass Plant Mister (300ml)',
    slug: 'vintage-brass-plant-mister',
    description: 'Hand-polished solid brass fine mist spray pump for moisture loving orchids & ferns.',
    sku: 'TOOL-MISTER-02',
    price: 749,
    mrp: 1099,
    discount: 31,
    stock: 45,
    status: 'ACTIVE',
    rating: 4.78,
    reviewCount: 29,
    isFeatured: false,
    isBestSeller: true,
    isNewArrival: true,
    petFriendly: true,
    images: JSON.stringify(['https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80']),
    categoryId: 'tools',
    categorySlug: 'tools',
    specialFilter: 'Easy Growing',
    availability: 'In Stock',
  },
];

interface CategoryFilteredProductsProps {
  activeCategory: string;
  onCategoryChange?: (slug: string) => void;
}

const CatalogCard: React.FC<{
  product: FilterableProduct;
  isInWishlist: (id: string) => boolean;
  toggleWishlist: (p: FilterableProduct) => void;
  addToCart: (p: FilterableProduct, qty: number) => void;
}> = ({ product, isInWishlist, toggleWishlist, addToCart }) => {
  const [imgError, setImgError] = useState(false);
  let images: string[] = [];
  try {
    images = JSON.parse(product.images);
  } catch {
    images = [];
  }
  const mainImg = images[0] || 'https://images.unsplash.com/photo-1592417817098-8f3d6ef23a85?auto=format&fit=crop&w=800&q=80';
  const isWish = isInWishlist(product.id);

  // Format rating nicely (e.g. 4.8 or 4.47)
  const formattedRating = product.rating % 1 === 0 ? product.rating.toFixed(1) : product.rating;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      key={product.id}
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: '20px',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxShadow: '0 4px 18px rgba(0, 0, 0, 0.04)',
        border: '1px solid #ECE7DE',
        transition: 'transform 300ms ease, box-shadow 300ms ease',
      }}
      whileHover={{ y: -5, boxShadow: '0 14px 32px rgba(0, 0, 0, 0.1)' }}
    >
      {/* TOP IMAGE CONTAINER */}
      <Link
        href={`/products/${product.slug}`}
        style={{
          position: 'relative',
          width: '100%',
          paddingTop: '86%',
          backgroundColor: '#EAE6DF',
          borderRadius: '16px 16px 0 0',
          overflow: 'hidden',
          display: 'block',
          cursor: 'pointer',
        }}
      >
        {!imgError ? (
          <Image
            src={mainImg}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            style={{ objectFit: 'cover', transition: 'transform 400ms ease' }}
            onError={() => setImgError(true)}
          />
        ) : (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(135deg, #1B4332 0%, #2D6A4F 60%, #0D2818 100%)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#EAF4EE',
              padding: '1.25rem',
              textAlign: 'center',
            }}
          >
            <span style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🌱</span>
            <span style={{ fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.02em', lineHeight: 1.3 }}>
              {product.name}
            </span>
          </div>
        )}

        {/* RATING BADGE AT BOTTOM LEFT OF IMAGE */}
        <div
          style={{
            position: 'absolute',
            bottom: '10px',
            left: '10px',
            zIndex: 2,
            backgroundColor: '#FFFFFF',
            padding: '3px 8px',
            borderRadius: '4px',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            fontSize: '0.75rem',
            fontWeight: 700,
            color: '#111111',
            boxShadow: '0 2px 6px rgba(0, 0, 0, 0.12)',
            border: '1px solid rgba(0, 0, 0, 0.05)',
          }}
        >
          <span>{formattedRating}</span>
          <Star size={11} fill="#05472A" color="#05472A" />
          <span style={{ color: '#C0C0C0', fontWeight: 300 }}>|</span>
          <span style={{ color: '#666666', fontWeight: 400 }}>{product.reviewCount}</span>
        </div>

        {/* WISHLIST BUTTON AT TOP RIGHT */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product);
          }}
          aria-label="Save to Wishlist"
          style={{
            position: 'absolute',
            top: '10px',
            right: '10px',
            zIndex: 2,
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            backgroundColor: 'rgba(255, 255, 255, 0.9)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: 'none',
            cursor: 'pointer',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
            transition: 'transform 150ms ease',
          }}
        >
          <Heart size={16} fill={isWish ? '#C86D51' : 'none'} color={isWish ? '#C86D51' : '#4A5568'} />
        </button>
      </Link>

      {/* BOTTOM CONTENT AREA */}
      <div
        style={{
          padding: '1.25rem 1rem',
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          justifyContent: 'space-between',
        }}
      >
        <div>
          {/* Product Title (Classic Bold Serif) */}
          <Link href={`/products/${product.slug}`} style={{ textDecoration: 'none' }}>
            <h3
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.05rem',
                fontWeight: 700,
                color: '#111111',
                lineHeight: 1.35,
                margin: 0,
                minHeight: '2.5em',
                cursor: 'pointer',
              }}
            >
              {product.name}
            </h3>
          </Link>
        </div>

        {/* PRICE AND VIEW PRODUCT BUTTON ROW */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: '1rem',
            gap: '8px',
          }}
        >
          {/* Price Display */}
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '1.15rem',
                fontWeight: 800,
                color: '#111111',
              }}
            >
              ₹{product.price}
            </span>
            {product.mrp && product.mrp > product.price && (
              <span
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.825rem',
                  color: '#888888',
                  textDecoration: 'line-through',
                }}
              >
                ₹{product.mrp}
              </span>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            {/* VIEW PRODUCT LINK */}
            <Link
              href={`/products/${product.slug}`}
              style={{
                backgroundColor: '#05472A',
                color: '#FFFFFF',
                padding: '0.65rem 1rem',
                borderRadius: '999px',
                fontSize: '0.8125rem',
                fontWeight: 700,
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                whiteSpace: 'nowrap',
                transition: 'background-color 200ms ease, transform 150ms ease',
                boxShadow: '0 4px 12px rgba(5, 71, 42, 0.22)',
                cursor: 'pointer',
              }}
            >
              View Product
            </Link>

            {/* QUICK ADD TO CART ICON BUTTON */}
            <button
              onClick={() => addToCart(product, 1)}
              aria-label="Add to cart"
              style={{
                backgroundColor: '#EAF4EE',
                color: '#1B4332',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px solid rgba(27, 67, 50, 0.2)',
                cursor: 'pointer',
                flexShrink: 0,
                transition: 'all 200ms ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#1B4332';
                e.currentTarget.style.color = '#FFFFFF';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#EAF4EE';
                e.currentTarget.style.color = '#1B4332';
              }}
            >
              <ShoppingBag size={15} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export const CategoryFilteredProducts: React.FC<CategoryFilteredProductsProps> = ({
  activeCategory,
  onCategoryChange,
}) => {
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToCart } = useCart();

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  // Filter Drawer Open State & Sub-Level View State
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeFilterCategory, setActiveFilterCategory] = useState<string | null>(null);

  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [drawerOpen]);

  useEffect(() => {
    const handleSelectCategoryEvent = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail && detail.categorySlug) {
        if (onCategoryChange) {
          onCategoryChange(detail.categorySlug);
        }
        if (detail.subfilter) {
          const { type, value } = detail.subfilter;
          if (type === 'veg') setSelectedVegTypes([value]);
          if (type === 'flower') setSelectedFlowerFilters([value]);
          if (type === 'container') setSelectedContainerTypes([value]);
          if (type === 'special') setSelectedSpecialFilters([value]);
        } else {
          setSelectedVegTypes([]);
          setSelectedFlowerFilters([]);
          setSelectedContainerTypes([]);
          setSelectedSpecialFilters([]);
          setSelectedAvailability([]);
          setMaxPrice(5000);
        }
      }
    };

    window.addEventListener('gn_select_category', handleSelectCategoryEvent);

    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const catParam = params.get('category');
      if (catParam && onCategoryChange) {
        onCategoryChange(catParam);
      }
    }

    return () => {
      window.removeEventListener('gn_select_category', handleSelectCategoryEvent);
    };
  }, [onCategoryChange]);

  // Selected Filter Choices State
  const [selectedVegTypes, setSelectedVegTypes] = useState<string[]>([]);
  const [selectedFlowerFilters, setSelectedFlowerFilters] = useState<string[]>([]);
  const [selectedContainerTypes, setSelectedContainerTypes] = useState<string[]>([]);
  const [selectedSpecialFilters, setSelectedSpecialFilters] = useState<string[]>([]);
  const [selectedAvailability, setSelectedAvailability] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(5000);

  // Sort & Accordion State
  const [sortBy, setSortBy] = useState<string>('featured');
  const [sortDropdownOpen, setSortDropdownOpen] = useState(false);
  const [expandedSections, setExpandedSections] = useState<string[]>(['vegetable_type', 'price']);

  const toggleSection = (id: string) => {
    setExpandedSections((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Quick Filter Pill State
  const [activeQuickPill, setActiveQuickPill] = useState<string>('all');

  const handleQuickPillClick = (pillId: string) => {
    setActiveQuickPill(pillId);
    setSelectedVegTypes([]);
    setSelectedFlowerFilters([]);
    setSelectedContainerTypes([]);
    setSelectedSpecialFilters([]);
    setSelectedAvailability([]);
    setMaxPrice(5000);

    if (pillId === 'beginners') {
      setSelectedSpecialFilters(['For Beginners']);
    } else if (pillId === 'easy') {
      setSelectedSpecialFilters(['Easy Growing']);
    } else if (pillId === 'exotic') {
      setSelectedVegTypes(['Exotic Veggies']);
    } else if (pillId === 'leafy') {
      setSelectedVegTypes(['Leafy Veggies']);
    } else if (pillId === 'fragrant') {
      setSelectedFlowerFilters(['Fragrant Blooms']);
    } else if (pillId === 'under100') {
      setMaxPrice(100);
    }
  };

  // Filter category list definition matching Ugaoo design in image 3
  const filterCategories = [
    { id: 'vegetable_type', label: 'Vegetable Type' },
    { id: 'price', label: 'Price' },
    { id: 'days_to_harvest', label: 'Days to Harvest' },
    { id: 'flower_filters', label: 'Flower Filters' },
    { id: 'growing_container', label: 'Growing container type' },
    { id: 'growing_season', label: 'Growing Season' },
    { id: 'growth_pattern', label: 'Growth Pattern' },
    { id: 'sowing_time', label: 'Sowing Time (Months)' },
    { id: 'where_to_grow', label: 'Where to Grow' },
    { id: 'special_filters', label: 'Special Filters' },
    { id: 'availability', label: 'Availability' },
  ];

  // Options for Vegetable Type checkbox list (matching image 4)
  const vegetableTypeOptions = [
    { name: 'Beans', count: 5 },
    { name: 'Easy Growing', count: 27 },
    { name: 'Exotic Veggies', count: 19 },
    { name: 'For Beginners', count: 29 },
    { name: 'Fruit Vegetables', count: 18 },
    { name: 'Gourds', count: 6 },
    { name: 'Grow In Pots-Containers', count: 37 },
    { name: 'Leafy Veggies', count: 14 },
    { name: 'Microgreen', count: 13 },
    { name: 'Root', count: 6 },
  ];

  // Options for Flower Filters
  const flowerFilterOptions = [
    { name: 'Exotic Orchids', count: 12 },
    { name: 'Indoor Flowering', count: 18 },
    { name: 'Patio & Balcony Blooms', count: 24 },
    { name: 'Fragrant Blooms', count: 15 },
    { name: 'Seasonal Blooms', count: 30 },
  ];

  // Options for Container Types
  const containerTypeOptions = [
    { name: 'Grow In Pots-Containers', count: 42 },
    { name: 'Artisanal Terracotta', count: 15 },
    { name: 'Glazed Ceramic', count: 20 },
    { name: 'Grow In Trays', count: 12 },
  ];

  // Options for Special Filters
  const specialFilterOptions = [
    { name: 'For Beginners', count: 35 },
    { name: 'Easy Growing', count: 40 },
    { name: 'Exotic Veggies', count: 19 },
    { name: 'Architectural Specimen', count: 8 },
    { name: 'Weather Resistant', count: 14 },
  ];

  // Options for Availability
  const availabilityOptions = [
    { name: 'In Stock', count: 24 },
    { name: 'Pre-Order', count: 4 },
  ];

  const sortOptions = [
    { id: 'featured', label: 'Featured' },
    { id: 'relevant', label: 'Most relevant' },
    { id: 'bestselling', label: 'Best selling' },
    { id: 'az', label: 'Alphabetically, A-Z' },
    { id: 'za', label: 'Alphabetically, Z-A' },
    { id: 'low_high', label: 'Price, low to high' },
    { id: 'high_low', label: 'Price, high to low' },
    { id: 'old_new', label: 'Date, old to new' },
    { id: 'new_old', label: 'Date, new to old' },
  ];

  const handleToggleVegType = (name: string) => {
    setSelectedVegTypes((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  };

  const handleToggleFlowerFilter = (name: string) => {
    setSelectedFlowerFilters((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  };

  const handleToggleContainer = (name: string) => {
    setSelectedContainerTypes((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  };

  const handleToggleSpecial = (name: string) => {
    setSelectedSpecialFilters((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  };

  const handleToggleAvailability = (name: string) => {
    setSelectedAvailability((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  };

  const clearFilters = () => {
    setSelectedVegTypes([]);
    setSelectedFlowerFilters([]);
    setSelectedContainerTypes([]);
    setSelectedSpecialFilters([]);
    setSelectedAvailability([]);
    setMaxPrice(5000);
  };

  // Filter and Sort logic
  const filteredProducts = useMemo(() => {
    let result = [...CATALOG_DATA];

    // Filter by Top Section Category Selection
    if (activeCategory && activeCategory !== 'all') {
      result = result.filter((p) => p.categorySlug === activeCategory);
    }

    // Filter by Vegetable Type
    if (selectedVegTypes.length > 0) {
      result = result.filter((p) =>
        p.vegetableType
          ? selectedVegTypes.includes(p.vegetableType)
          : selectedVegTypes.some((v) => p.specialFilter === v || p.containerType === v)
      );
    }

    // Filter by Flower Filters
    if (selectedFlowerFilters.length > 0) {
      result = result.filter((p) => p.flowerFilter && selectedFlowerFilters.includes(p.flowerFilter));
    }

    // Filter by Container Type
    if (selectedContainerTypes.length > 0) {
      result = result.filter((p) => p.containerType && selectedContainerTypes.includes(p.containerType));
    }

    // Filter by Special Filters
    if (selectedSpecialFilters.length > 0) {
      result = result.filter((p) => p.specialFilter && selectedSpecialFilters.includes(p.specialFilter));
    }

    // Filter by Availability
    if (selectedAvailability.length > 0) {
      result = result.filter((p) => p.availability && selectedAvailability.includes(p.availability));
    }

    // Filter by Max Price
    if (maxPrice < 5000) {
      result = result.filter((p) => p.price <= maxPrice);
    }

    // Sorting
    if (sortBy === 'az') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'za') {
      result.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortBy === 'low_high') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'high_low') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'bestselling') {
      result.sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0));
    } else if (sortBy === 'relevant' || sortBy === 'featured') {
      result.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
    } else if (sortBy === 'new_old') {
      result.sort((a, b) => (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0));
    } else if (sortBy === 'old_new') {
      result.sort((a, b) => (a.isNewArrival ? 1 : 0) - (b.isNewArrival ? 1 : 0));
    }

    return result;
  }, [
    activeCategory,
    selectedVegTypes,
    selectedFlowerFilters,
    selectedContainerTypes,
    selectedSpecialFilters,
    selectedAvailability,
    maxPrice,
    sortBy,
  ]);

  // Pagination State & Logic (8 products per page)
  const ITEMS_PER_PAGE = 8;
  const [currentPage, setCurrentPage] = useState<number>(1);

  useEffect(() => {
    setCurrentPage(1);
  }, [
    activeCategory,
    selectedVegTypes,
    selectedFlowerFilters,
    selectedContainerTypes,
    selectedSpecialFilters,
    selectedAvailability,
    maxPrice,
    sortBy,
  ]);

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);

  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProducts, currentPage]);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      const el = document.getElementById('category-products-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const activeFilterCount =
    selectedVegTypes.length +
    selectedFlowerFilters.length +
    selectedContainerTypes.length +
    selectedSpecialFilters.length +
    selectedAvailability.length +
    (maxPrice < 5000 ? 1 : 0);

  const currentSortLabel = sortOptions.find((s) => s.id === sortBy)?.label || 'Featured';

  return (
    <div id="catalog" style={{ backgroundColor: '#FAF7F2', paddingTop: '1.5rem', paddingBottom: '4rem', minHeight: '600px' }}>
      <div className="container">
        
        {/* =========================================================================
            1. QUICK FILTER PILLS BAR (Instant 1-Click Filters)
            ========================================================================= */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            overflowX: 'auto',
            paddingBottom: '0.85rem',
            marginBottom: '1.25rem',
            scrollbarWidth: 'none',
            WebkitOverflowScrolling: 'touch',
          }}
        >
          {[
            { id: 'all', label: 'All Items' },
            { id: 'beginners', label: 'For Beginners 🪴' },
            { id: 'easy', label: 'Easy Growing 🌱' },
            { id: 'exotic', label: 'Exotic Veggies 🌶️' },
            { id: 'leafy', label: 'Leafy Veggies 🥬' },
            { id: 'fragrant', label: 'Fragrant Blooms 🌸' },
            { id: 'under100', label: 'Under ₹100 🏷️' },
          ].map((pill) => {
            const isSelected = activeQuickPill === pill.id;
            return (
              <button
                key={pill.id}
                onClick={() => handleQuickPillClick(pill.id)}
                style={{
                  padding: '0.55rem 1.2rem',
                  borderRadius: '999px',
                  backgroundColor: isSelected ? '#05472A' : '#FFFFFF',
                  color: isSelected ? '#FFFFFF' : '#222222',
                  border: isSelected ? '1px solid #05472A' : '1px solid #E5E0D8',
                  fontSize: '0.8125rem',
                  fontWeight: isSelected ? 700 : 500,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  boxShadow: isSelected ? '0 4px 14px rgba(5, 71, 42, 0.22)' : '0 2px 6px rgba(0, 0, 0, 0.03)',
                  transition: 'all 200ms ease',
                }}
              >
                {pill.label}
              </button>
            );
          })}
        </div>

        {/* =========================================================================
            2. ACTIVE FILTERS REMOVABLE CHIPS BAR
            ========================================================================= */}
        {activeFilterCount > 0 && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              flexWrap: 'wrap',
              marginBottom: '1.5rem',
              padding: '0.75rem 1.15rem',
              backgroundColor: '#FFFFFF',
              borderRadius: '14px',
              border: '1px solid #ECE7DE',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.03)',
            }}
          >
            <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#666666', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Active Filters:
            </span>
            {selectedVegTypes.map((v) => (
              <span
                key={v}
                onClick={() => handleToggleVegType(v)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '4px 11px',
                  borderRadius: '999px',
                  backgroundColor: '#EAF4EE',
                  color: '#05472A',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                {v} <X size={13} />
              </span>
            ))}
            {selectedFlowerFilters.map((f) => (
              <span
                key={f}
                onClick={() => handleToggleFlowerFilter(f)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '4px 11px',
                  borderRadius: '999px',
                  backgroundColor: '#FAF2E6',
                  color: '#D48B38',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                {f} <X size={13} />
              </span>
            ))}
            {selectedSpecialFilters.map((s) => (
              <span
                key={s}
                onClick={() => handleToggleSpecial(s)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '4px 11px',
                  borderRadius: '999px',
                  backgroundColor: '#F8ECE7',
                  color: '#C86D51',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                {s} <X size={13} />
              </span>
            ))}
            {selectedContainerTypes.map((c) => (
              <span
                key={c}
                onClick={() => handleToggleContainer(c)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '4px 11px',
                  borderRadius: '999px',
                  backgroundColor: '#EDF2F7',
                  color: '#2D3748',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                {c} <X size={13} />
              </span>
            ))}
            {maxPrice < 5000 && (
              <span
                onClick={() => setMaxPrice(5000)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '4px 11px',
                  borderRadius: '999px',
                  backgroundColor: '#EDF2F7',
                  color: '#2D3748',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Under ₹{maxPrice} <X size={13} />
              </span>
            )}
            <button
              onClick={clearFilters}
              style={{
                backgroundColor: 'transparent',
                border: 'none',
                color: '#C86D51',
                fontSize: '0.78rem',
                fontWeight: 700,
                cursor: 'pointer',
                marginLeft: 'auto',
                textDecoration: 'underline',
              }}
            >
              Clear All
            </button>
          </div>
        )}

        {/* =========================================================================
            TOP CONTROL BAR: FILTER BUTTON & SORT DROPDOWN
            ========================================================================= */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingBottom: '1.25rem',
            marginBottom: '1.5rem',
            borderBottom: '1px solid #EBE4D8',
          }}
        >
          {/* FILTER BUTTON */}
          <button
            onClick={() => setDrawerOpen(true)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              backgroundColor: '#05472A',
              border: 'none',
              color: '#FFFFFF',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.85rem',
              fontWeight: 700,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              padding: '0.65rem 1.4rem',
              borderRadius: '999px',
              boxShadow: '0 4px 14px rgba(5, 71, 42, 0.22)',
              transition: 'all 200ms ease',
            }}
          >
            <SlidersHorizontal size={16} color="#FFFFFF" />
            <span>FILTER</span>
            {activeFilterCount > 0 && (
              <span
                style={{
                  backgroundColor: '#FFFFFF',
                  color: '#05472A',
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  width: '20px',
                  height: '20px',
                  borderRadius: '50%',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {activeFilterCount}
              </span>
            )}
          </button>

          {/* SORT BY DROPDOWN */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setSortDropdownOpen(!sortDropdownOpen)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2DDD3',
                borderRadius: '999px',
                color: '#0D2818',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.85rem',
                fontWeight: 600,
                cursor: 'pointer',
                padding: '0.55rem 1.15rem',
                boxShadow: '0 2px 6px rgba(0,0,0,0.04)',
              }}
            >
              <span>Sort by: <strong>{currentSortLabel}</strong></span>
              <ChevronDown
                size={14}
                color="#0D2818"
                style={{ transform: sortDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 180ms ease' }}
              />
            </button>

            <AnimatePresence>
              {sortDropdownOpen && (
                <>
                  <div onClick={() => setSortDropdownOpen(false)} style={{ position: 'fixed', inset: 0, zIndex: 40 }} />
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    style={{
                      position: 'absolute',
                      right: 0,
                      top: 'calc(100% + 8px)',
                      zIndex: 50,
                      backgroundColor: '#FFFFFF',
                      borderRadius: '14px',
                      boxShadow: '0 12px 36px rgba(9, 31, 19, 0.16)',
                      border: '1px solid #ECE7DE',
                      minWidth: '220px',
                      padding: '0.5rem 0',
                      overflow: 'hidden',
                    }}
                  >
                    {sortOptions.map((opt) => {
                      const isSelected = sortBy === opt.id;
                      return (
                        <button
                          key={opt.id}
                          onClick={() => {
                            setSortBy(opt.id);
                            setSortDropdownOpen(false);
                          }}
                          style={{
                            width: '100%',
                            textAlign: 'left',
                            padding: '0.65rem 1.25rem',
                            fontSize: '0.85rem',
                            color: isSelected ? '#05472A' : '#333333',
                            fontWeight: isSelected ? 700 : 400,
                            backgroundColor: isSelected ? '#EAF4EE' : 'transparent',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            cursor: 'pointer',
                          }}
                        >
                          <span>{isSelected ? `✓ ${opt.label}` : opt.label}</span>
                        </button>
                      );
                    })}
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>



        {/* =========================================================================
            UNIQUE LUXURY ACCORDION SIDE DRAWER
            ========================================================================= */}
        {mounted &&
          createPortal(
            <AnimatePresence>
              {drawerOpen && (
                <>
                  {/* BACKDROP OVERLAY */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setDrawerOpen(false)}
                    style={{
                      position: 'fixed',
                      inset: 0,
                      backgroundColor: 'rgba(9, 31, 19, 0.55)',
                      zIndex: 99999,
                      backdropFilter: 'blur(4px)',
                    }}
                  />

                  {/* SLIDE-IN ACCORDION PANEL (RIGHT SIDE) */}
                  <motion.div
                    initial={{ x: '100%' }}
                    animate={{ x: 0 }}
                    exit={{ x: '100%' }}
                    transition={{ type: 'spring', damping: 28, stiffness: 280 }}
                    style={{
                      position: 'fixed',
                      top: 0,
                      right: 0,
                      bottom: 0,
                      height: '100%',
                      width: '100%',
                      maxWidth: '420px',
                      backgroundColor: '#FAF7F2',
                      zIndex: 100000,
                      boxShadow: '-12px 0 40px rgba(9, 31, 19, 0.28)',
                      display: 'flex',
                      flexDirection: 'column',
                    }}
                  >
                    {/* DRAWER HEADER */}
                    <div
                      style={{
                        padding: '1.25rem 1.5rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        borderBottom: '1px solid #ECE7DE',
                        backgroundColor: '#FFFFFF',
                        flexShrink: 0,
                      }}
                    >
                      <div>
                        <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', fontWeight: 700, color: '#0D2818', margin: 0 }}>
                          Refine Botanicals
                        </h3>
                        <span style={{ fontSize: '0.78rem', color: '#666666' }}>
                          {filteredProducts.length} matching items
                        </span>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        {activeFilterCount > 0 && (
                          <button
                            onClick={clearFilters}
                            style={{
                              backgroundColor: 'transparent',
                              border: 'none',
                              color: '#C86D51',
                              fontSize: '0.78rem',
                              fontWeight: 700,
                              cursor: 'pointer',
                              textDecoration: 'underline',
                            }}
                          >
                            Reset All
                          </button>
                        )}
                        <button
                          onClick={() => setDrawerOpen(false)}
                          style={{
                            backgroundColor: '#EAE6DF',
                            border: 'none',
                            borderRadius: '50%',
                            width: '32px',
                            height: '32px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            color: '#0D2818',
                          }}
                        >
                          <X size={16} />
                        </button>
                      </div>
                    </div>

                    {/* DRAWER BODY: INLINE ACCORDION CARDS */}
                    <div
                      onWheel={(e) => e.stopPropagation()}
                      onTouchMove={(e) => e.stopPropagation()}
                      style={{
                        padding: '1.25rem 1.15rem',
                        overflowY: 'auto',
                        overflowX: 'hidden',
                        flex: '1 1 0%',
                        minHeight: 0,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '12px',
                        WebkitOverflowScrolling: 'touch',
                        overscrollBehavior: 'contain',
                      }}
                    >
                      
                      {/* 1. Vegetable Type Accordion */}
                      <div style={{ backgroundColor: '#FFFFFF', borderRadius: '14px', border: '1px solid #ECE7DE', overflow: 'hidden', flexShrink: 0 }}>
                        <button
                          onClick={() => toggleSection('vegetable_type')}
                          style={{
                            width: '100%',
                            padding: '1.1rem 1.25rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            backgroundColor: 'transparent',
                            border: 'none',
                            cursor: 'pointer',
                            textAlign: 'left',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <span style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', lineHeight: 1 }}>🌿</span>
                            <span style={{ fontFamily: "'Outfit', var(--font-outfit), var(--font-sans), sans-serif", fontWeight: 700, fontSize: '0.95rem', color: '#0D2818', lineHeight: 1.2 }}>
                              Vegetable Type
                            </span>
                            {selectedVegTypes.length > 0 && (
                              <span style={{ backgroundColor: '#05472A', color: '#FFFFFF', fontSize: '0.68rem', borderRadius: '999px', padding: '2px 8px', fontWeight: 800, lineHeight: 1 }}>
                                {selectedVegTypes.length}
                              </span>
                            )}
                          </div>
                          <ChevronDown size={16} style={{ transform: expandedSections.includes('vegetable_type') ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 200ms ease', color: '#0D2818', flexShrink: 0 }} />
                        </button>

                        <AnimatePresence initial={false}>
                          {expandedSections.includes('vegetable_type') && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2, ease: 'easeInOut' }}
                              style={{ overflow: 'hidden', padding: '0 1.25rem 1.15rem 1.25rem', display: 'flex', flexDirection: 'column', gap: '8px' }}
                            >
                              {vegetableTypeOptions.map((opt) => {
                                const isChecked = selectedVegTypes.includes(opt.name);
                                return (
                                  <div
                                    key={opt.name}
                                    onClick={() => handleToggleVegType(opt.name)}
                                    style={{
                                      padding: '0.75rem 1rem',
                                      borderRadius: '10px',
                                      backgroundColor: isChecked ? '#EAF4EE' : '#FAF7F2',
                                      border: isChecked ? '1.5px solid #05472A' : '1px solid #EAE6DF',
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'space-between',
                                      cursor: 'pointer',
                                      transition: 'all 150ms ease',
                                    }}
                                  >
                                    <span style={{ fontFamily: "'Outfit', var(--font-outfit), var(--font-sans), sans-serif", fontSize: '0.875rem', fontWeight: isChecked ? 700 : 500, color: isChecked ? '#05472A' : '#222222', lineHeight: 1.3 }}>
                                      {opt.name}
                                    </span>
                                    <span style={{ fontFamily: "'Outfit', var(--font-outfit), var(--font-sans), sans-serif", fontSize: '0.78rem', color: '#777777', fontWeight: 500 }}>
                                      ({opt.count})
                                    </span>
                                  </div>
                                );
                              })}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* 2. Flower Filters Accordion */}
                      <div style={{ backgroundColor: '#FFFFFF', borderRadius: '14px', border: '1px solid #ECE7DE', overflow: 'hidden', flexShrink: 0 }}>
                        <button
                          onClick={() => toggleSection('flower_filters')}
                          style={{
                            width: '100%',
                            padding: '1.1rem 1.25rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            backgroundColor: 'transparent',
                            border: 'none',
                            cursor: 'pointer',
                            textAlign: 'left',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <span style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', lineHeight: 1 }}>🌸</span>
                            <span style={{ fontFamily: "'Outfit', var(--font-outfit), var(--font-sans), sans-serif", fontWeight: 700, fontSize: '0.95rem', color: '#0D2818', lineHeight: 1.2 }}>
                              Flower Filters
                            </span>
                            {selectedFlowerFilters.length > 0 && (
                              <span style={{ backgroundColor: '#D48B38', color: '#FFFFFF', fontSize: '0.68rem', borderRadius: '999px', padding: '2px 8px', fontWeight: 800, lineHeight: 1 }}>
                                {selectedFlowerFilters.length}
                              </span>
                            )}
                          </div>
                          <ChevronDown size={16} style={{ transform: expandedSections.includes('flower_filters') ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 200ms ease', color: '#0D2818', flexShrink: 0 }} />
                        </button>

                        <AnimatePresence initial={false}>
                          {expandedSections.includes('flower_filters') && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2, ease: 'easeInOut' }}
                              style={{ overflow: 'hidden', padding: '0 1.25rem 1.15rem 1.25rem', display: 'flex', flexDirection: 'column', gap: '8px' }}
                            >
                              {flowerFilterOptions.map((opt) => {
                                const isChecked = selectedFlowerFilters.includes(opt.name);
                                return (
                                  <div
                                    key={opt.name}
                                    onClick={() => handleToggleFlowerFilter(opt.name)}
                                    style={{
                                      padding: '0.75rem 1rem',
                                      borderRadius: '10px',
                                      backgroundColor: isChecked ? '#FAF2E6' : '#FAF7F2',
                                      border: isChecked ? '1.5px solid #D48B38' : '1px solid #EAE6DF',
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'space-between',
                                      cursor: 'pointer',
                                      transition: 'all 150ms ease',
                                    }}
                                  >
                                    <span style={{ fontFamily: "'Outfit', var(--font-outfit), var(--font-sans), sans-serif", fontSize: '0.875rem', fontWeight: isChecked ? 700 : 500, color: isChecked ? '#D48B38' : '#222222', lineHeight: 1.3 }}>
                                      {opt.name}
                                    </span>
                                    <span style={{ fontFamily: "'Outfit', var(--font-outfit), var(--font-sans), sans-serif", fontSize: '0.78rem', color: '#777777', fontWeight: 500 }}>
                                      ({opt.count})
                                    </span>
                                  </div>
                                );
                              })}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* 3. Container Type Accordion */}
                      <div style={{ backgroundColor: '#FFFFFF', borderRadius: '14px', border: '1px solid #ECE7DE', overflow: 'hidden', flexShrink: 0 }}>
                        <button
                          onClick={() => toggleSection('growing_container')}
                          style={{
                            width: '100%',
                            padding: '1.1rem 1.25rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            backgroundColor: 'transparent',
                            border: 'none',
                            cursor: 'pointer',
                            textAlign: 'left',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <span style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', lineHeight: 1 }}>🪴</span>
                            <span style={{ fontFamily: "'Outfit', var(--font-outfit), var(--font-sans), sans-serif", fontWeight: 700, fontSize: '0.95rem', color: '#0D2818', lineHeight: 1.2 }}>
                              Growing Container
                            </span>
                            {selectedContainerTypes.length > 0 && (
                              <span style={{ backgroundColor: '#2D3748', color: '#FFFFFF', fontSize: '0.68rem', borderRadius: '999px', padding: '2px 8px', fontWeight: 800, lineHeight: 1 }}>
                                {selectedContainerTypes.length}
                              </span>
                            )}
                          </div>
                          <ChevronDown size={16} style={{ transform: expandedSections.includes('growing_container') ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 200ms ease', color: '#0D2818', flexShrink: 0 }} />
                        </button>

                        <AnimatePresence initial={false}>
                          {expandedSections.includes('growing_container') && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2, ease: 'easeInOut' }}
                              style={{ overflow: 'hidden', padding: '0 1.25rem 1.15rem 1.25rem', display: 'flex', flexDirection: 'column', gap: '8px' }}
                            >
                              {containerTypeOptions.map((opt) => {
                                const isChecked = selectedContainerTypes.includes(opt.name);
                                return (
                                  <div
                                    key={opt.name}
                                    onClick={() => handleToggleContainer(opt.name)}
                                    style={{
                                      padding: '0.75rem 1rem',
                                      borderRadius: '10px',
                                      backgroundColor: isChecked ? '#EDF2F7' : '#FAF7F2',
                                      border: isChecked ? '1.5px solid #2D3748' : '1px solid #EAE6DF',
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'space-between',
                                      cursor: 'pointer',
                                      transition: 'all 150ms ease',
                                    }}
                                  >
                                    <span style={{ fontFamily: "'Outfit', var(--font-outfit), var(--font-sans), sans-serif", fontSize: '0.875rem', fontWeight: isChecked ? 700 : 500, color: isChecked ? '#2D3748' : '#222222', lineHeight: 1.3 }}>
                                      {opt.name}
                                    </span>
                                    <span style={{ fontFamily: "'Outfit', var(--font-outfit), var(--font-sans), sans-serif", fontSize: '0.78rem', color: '#777777', fontWeight: 500 }}>
                                      ({opt.count})
                                    </span>
                                  </div>
                                );
                              })}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* 4. Special Traits Accordion */}
                      <div style={{ backgroundColor: '#FFFFFF', borderRadius: '14px', border: '1px solid #ECE7DE', overflow: 'hidden', flexShrink: 0 }}>
                        <button
                          onClick={() => toggleSection('special_filters')}
                          style={{
                            width: '100%',
                            padding: '1.1rem 1.25rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            backgroundColor: 'transparent',
                            border: 'none',
                            cursor: 'pointer',
                            textAlign: 'left',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <span style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', lineHeight: 1 }}>✨</span>
                            <span style={{ fontFamily: "'Outfit', var(--font-outfit), var(--font-sans), sans-serif", fontWeight: 700, fontSize: '0.95rem', color: '#0D2818', lineHeight: 1.2 }}>
                              Special Traits
                            </span>
                            {selectedSpecialFilters.length > 0 && (
                              <span style={{ backgroundColor: '#C86D51', color: '#FFFFFF', fontSize: '0.68rem', borderRadius: '999px', padding: '2px 8px', fontWeight: 800, lineHeight: 1 }}>
                                {selectedSpecialFilters.length}
                              </span>
                            )}
                          </div>
                          <ChevronDown size={16} style={{ transform: expandedSections.includes('special_filters') ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 200ms ease', color: '#0D2818', flexShrink: 0 }} />
                        </button>

                        <AnimatePresence initial={false}>
                          {expandedSections.includes('special_filters') && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2, ease: 'easeInOut' }}
                              style={{ overflow: 'hidden', padding: '0 1.25rem 1.15rem 1.25rem', display: 'flex', flexDirection: 'column', gap: '8px' }}
                            >
                              {specialFilterOptions.map((opt) => {
                                const isChecked = selectedSpecialFilters.includes(opt.name);
                                return (
                                  <div
                                    key={opt.name}
                                    onClick={() => handleToggleSpecial(opt.name)}
                                    style={{
                                      padding: '0.75rem 1rem',
                                      borderRadius: '10px',
                                      backgroundColor: isChecked ? '#F8ECE7' : '#FAF7F2',
                                      border: isChecked ? '1.5px solid #C86D51' : '1px solid #EAE6DF',
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'space-between',
                                      cursor: 'pointer',
                                      transition: 'all 150ms ease',
                                    }}
                                  >
                                    <span style={{ fontFamily: "'Outfit', var(--font-outfit), var(--font-sans), sans-serif", fontSize: '0.875rem', fontWeight: isChecked ? 700 : 500, color: isChecked ? '#C86D51' : '#222222', lineHeight: 1.3 }}>
                                      {opt.name}
                                    </span>
                                    <span style={{ fontFamily: "'Outfit', var(--font-outfit), var(--font-sans), sans-serif", fontSize: '0.78rem', color: '#777777', fontWeight: 500 }}>
                                      ({opt.count})
                                    </span>
                                  </div>
                                );
                              })}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* 5. Price Range Accordion */}
                      <div style={{ backgroundColor: '#FFFFFF', borderRadius: '14px', border: '1px solid #ECE7DE', overflow: 'hidden', flexShrink: 0 }}>
                        <button
                          onClick={() => toggleSection('price')}
                          style={{
                            width: '100%',
                            padding: '1.1rem 1.25rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            backgroundColor: 'transparent',
                            border: 'none',
                            cursor: 'pointer',
                            textAlign: 'left',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <span style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', lineHeight: 1 }}>🏷️</span>
                            <span style={{ fontFamily: "'Outfit', var(--font-outfit), var(--font-sans), sans-serif", fontWeight: 700, fontSize: '0.95rem', color: '#0D2818', lineHeight: 1.2 }}>
                              Price Range
                            </span>
                            {maxPrice < 5000 && (
                              <span style={{ backgroundColor: '#05472A', color: '#FFFFFF', fontSize: '0.68rem', borderRadius: '999px', padding: '2px 8px', fontWeight: 800, lineHeight: 1 }}>
                                ≤ ₹{maxPrice}
                              </span>
                            )}
                          </div>
                          <ChevronDown size={16} style={{ transform: expandedSections.includes('price') ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 200ms ease', color: '#0D2818', flexShrink: 0 }} />
                        </button>

                        <AnimatePresence initial={false}>
                          {expandedSections.includes('price') && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2, ease: 'easeInOut' }}
                              style={{ overflow: 'hidden', padding: '0 1.25rem 1.25rem 1.25rem' }}
                            >
                              <label style={{ display: 'block', fontFamily: "'Outfit', var(--font-outfit), var(--font-sans), sans-serif", fontSize: '0.875rem', fontWeight: 700, color: '#0D2818', marginBottom: '0.75rem' }}>
                                Maximum Budget: <span style={{ color: '#05472A' }}>₹{maxPrice}</span>
                              </label>
                              <input
                                type="range"
                                min={99}
                                max={5000}
                                step={50}
                                value={maxPrice}
                                onChange={(e) => setMaxPrice(Number(e.target.value))}
                                style={{ width: '100%', accentColor: '#05472A', cursor: 'pointer' }}
                              />
                              <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: "'Outfit', var(--font-outfit), var(--font-sans), sans-serif", fontSize: '0.78rem', color: '#777777', marginTop: '0.5rem', fontWeight: 500 }}>
                                <span>₹99</span>
                                <span>₹5,000</span>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                    </div>

                    {/* STICKY FOOTER APPLY BUTTON */}
                    <div style={{ padding: '1.15rem 1.5rem', borderTop: '1px solid #ECE7DE', backgroundColor: '#FFFFFF', flexShrink: 0 }}>
                      <button
                        onClick={() => setDrawerOpen(false)}
                        style={{
                          width: '100%',
                          backgroundColor: '#05472A',
                          color: '#FFFFFF',
                          padding: '0.9rem 0',
                          borderRadius: '999px',
                          fontFamily: 'var(--font-sans)',
                          fontSize: '0.875rem',
                          fontWeight: 700,
                          letterSpacing: '0.06em',
                          textTransform: 'uppercase',
                          border: 'none',
                          cursor: 'pointer',
                          boxShadow: '0 4px 14px rgba(5, 71, 42, 0.24)',
                        }}
                      >
                        APPLY ({filteredProducts.length} PRODUCTS)
                      </button>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>,
            document.body
          )}

        {/* =========================================================================
            PRODUCT CARDS GRID
            ========================================================================= */}
        {filteredProducts.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: '4rem 1.5rem',
              backgroundColor: '#FFFFFF',
              borderRadius: '20px',
              border: '1px solid #EBE4D8',
            }}
          >
            <p style={{ fontSize: '1.1rem', color: '#181D1A', marginBottom: '1rem', fontWeight: 600 }}>
              No products match your selected filters.
            </p>
            <button
              onClick={clearFilters}
              style={{
                backgroundColor: '#05472A',
                color: '#FFFFFF',
                padding: '0.75rem 1.75rem',
                borderRadius: '999px',
                fontWeight: 700,
                fontSize: '0.85rem',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <>
            <motion.div
              layout
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 240px), 1fr))',
                gap: '1.5rem',
              }}
            >
              {paginatedProducts.map((product) => (
                <CatalogCard
                  key={product.id}
                  product={product}
                  isInWishlist={isInWishlist}
                  toggleWishlist={toggleWishlist}
                  addToCart={addToCart}
                />
              ))}
            </motion.div>

            {/* PAGINATION CONTROLS */}
            {totalPages > 1 && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  marginTop: '3rem',
                  paddingTop: '1.5rem',
                }}
              >
                {(() => {
                  const pages: (number | string)[] = [];
                  if (totalPages <= 5) {
                    for (let i = 1; i <= totalPages; i++) pages.push(i);
                  } else {
                    pages.push(1);
                    if (currentPage > 3) pages.push('...');

                    const start = Math.max(2, currentPage - 1);
                    const end = Math.min(totalPages - 1, currentPage + 1);

                    for (let i = start; i <= end; i++) {
                      if (!pages.includes(i)) pages.push(i);
                    }

                    if (currentPage < totalPages - 2) pages.push('...');
                    if (!pages.includes(totalPages)) pages.push(totalPages);
                  }

                  return pages.map((pageNum, idx) => {
                    if (typeof pageNum === 'string') {
                      return (
                        <span key={`ellipsis-${idx}`} style={{ color: '#666666', fontSize: '0.95rem', padding: '0 4px' }}>
                          ...
                        </span>
                      );
                    }

                    const isCurrent = pageNum === currentPage;
                    return (
                      <button
                        key={pageNum}
                        onClick={() => handlePageChange(pageNum)}
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '4px',
                          backgroundColor: isCurrent ? '#05472A' : 'transparent',
                          color: isCurrent ? '#FFFFFF' : '#222222',
                          fontWeight: isCurrent ? 700 : 500,
                          fontSize: '0.9rem',
                          border: 'none',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          transition: 'all 150ms ease',
                        }}
                      >
                        {pageNum}
                      </button>
                    );
                  });
                })()}

                {/* NEXT BUTTON */}
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  style={{
                    backgroundColor: 'transparent',
                    color: currentPage === totalPages ? '#CCCCCC' : '#05472A',
                    fontWeight: 600,
                    fontSize: '0.9rem',
                    border: 'none',
                    cursor: currentPage === totalPages ? 'default' : 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    marginLeft: '6px',
                  }}
                >
                  <span>Next</span>
                  <span>›</span>
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
