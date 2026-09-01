let PrismaClientClass: any;
try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const prismaModule = require('@prisma/client');
  PrismaClientClass = prismaModule.PrismaClient;
} catch (e) {
  PrismaClientClass = class DummyPrismaClient {};
}

const prisma: any = PrismaClientClass ? new PrismaClientClass() : ({} as any);

async function main() {
  console.log('🌱 Seeding Grow Naturals database with luxury botanical products...');

  // Clean existing records
  await prisma.orderItem.deleteMany({});
  await prisma.order.deleteMany({});
  await prisma.cartItem.deleteMany({});
  await prisma.cart.deleteMany({});
  await prisma.wishlistItem.deleteMany({});
  await prisma.wishlist.deleteMany({});
  await prisma.productVariant.deleteMany({});
  await prisma.product.deleteMany({});
  await prisma.subcategory.deleteMany({});
  await prisma.category.deleteMany({});
  await prisma.address.deleteMany({});
  await prisma.customer.deleteMany({});
  await prisma.quizResponse.deleteMany({});
  await prisma.plantDoctorSubmission.deleteMany({});
  await prisma.contactInquiry.deleteMany({});

  // 1. Create Categories
  const flowersCategory = await prisma.category.create({
    data: {
      name: 'Flowers & Blooming',
      slug: 'flowers',
      description: 'Hand-nurtured blooming perennials, exotic orchids, and fragrant botanical centerpieces that bring elegance and life to any sanctuary.',
      image: 'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=1000&q=80',
      bannerImage: 'https://images.unsplash.com/photo-1566835261453-6258f1a14a60?auto=format&fit=crop&w=1800&q=80',
      featured: true,
      subcategories: {
        create: [
          { name: 'Exotic Orchids', slug: 'exotic-orchids', description: 'Rare Phalaenopsis and Dendrobium blooms' },
          { name: 'Indoor Flowering', slug: 'indoor-flowering', description: 'Low-light tolerant blossoms for rooms' },
          { name: 'Patio & Balcony Blooms', slug: 'patio-blooms', description: 'Sun-loving vibrant floral clusters' },
          { name: 'Fragrant Botanicals', slug: 'fragrant-plants', description: 'Jasmine, Gardenia, and night-blooming aromas' },
        ],
      },
    },
  });

  const potsCategory = await prisma.category.create({
    data: {
      name: 'Architectural Pots & Planters',
      slug: 'pots',
      description: 'Handcrafted terracotta, artisanal ceramic, and stone-composite planters sculpted to complement both modern interior spaces and lush landscape gardens.',
      image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=1000&q=80',
      bannerImage: 'https://images.unsplash.com/photo-1598880940371-c756e015fea1?auto=format&fit=crop&w=1800&q=80',
      featured: true,
      subcategories: {
        create: [
          { name: 'Artisanal Terracotta', slug: 'terracotta-pots', description: 'Hand-thrown porous clay with natural patina' },
          { name: 'Glazed Ceramic', slug: 'ceramic-planters', description: 'Minimalist stoneware with organic matte finishes' },
          { name: 'Fiberstone & Architectural', slug: 'fiberstone-planters', description: 'Lightweight weather-resistant statement pieces' },
          { name: 'Pedestals & Stands', slug: 'plant-stands', description: 'Solid teakwood and brass plant risers' },
        ],
      },
    },
  });

  const landscapingCategory = await prisma.category.create({
    data: {
      name: 'Landscaping & Specimen Plants',
      slug: 'landscaping',
      description: 'Architectural specimen trees, sculpted topiary, lush foliage, and comprehensive landscape curation for luxury residences, villas, and commercial estates.',
      image: 'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=1000&q=80',
      bannerImage: 'https://images.unsplash.com/photo-1558904541-efa8c4a08931?auto=format&fit=crop&w=1800&q=80',
      featured: true,
      subcategories: {
        create: [
          { name: 'Specimen Trees & Palms', slug: 'specimen-trees', description: 'Fiddle Leaf Fig, Areca, Ravenala, and Olive' },
          { name: 'Vertical & Balcony Greening', slug: 'vertical-greenery', description: 'Climbers, trailing ivies, and modular walls' },
          { name: 'Lawn & Ground Covers', slug: 'ground-covers', description: 'Bermuda grass, Mondo grass, and creeping thyme' },
          { name: 'Outdoor Ornamental Shrubs', slug: 'ornamental-shrubs', description: 'Bougainvillea, Plumeria, and Hibiscus varieties' },
        ],
      },
    },
  });

  const careCategory = await prisma.category.create({
    data: {
      name: 'Seeds, Soil & Plant Nutrition',
      slug: 'seeds-soil-care',
      description: 'Cold-pressed organic neem elixirs, bio-active potting blends, microbial feeds, and heirloom seeds crafted to ensure thriving botanical health.',
      image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1000&q=80',
      bannerImage: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1800&q=80',
      featured: true,
      subcategories: {
        create: [
          { name: 'Organic Fertilizers', slug: 'fertilizers', description: 'Seaweed extract and slow-release bio pellets' },
          { name: 'Botanical Pest Defense', slug: 'pest-defense', description: 'Neem-based organic treatments and foliage cleansers' },
          { name: 'Aroid & Premium Soil Mixes', slug: 'potting-soils', description: 'Chunky pine bark, perlite, and worm castings' },
          { name: 'Heirloom Floral Seeds', slug: 'heirloom-seeds', description: 'Non-GMO heritage wildflower & garden seeds' },
        ],
      },
    },
  });

  // Get subcategories
  const orchidsSub = await prisma.subcategory.findUnique({ where: { slug: 'exotic-orchids' } });
  const indoorFloweringSub = await prisma.subcategory.findUnique({ where: { slug: 'indoor-flowering' } });
  const patioBloomsSub = await prisma.subcategory.findUnique({ where: { slug: 'patio-blooms' } });
  const terracottaSub = await prisma.subcategory.findUnique({ where: { slug: 'terracotta-pots' } });
  const ceramicSub = await prisma.subcategory.findUnique({ where: { slug: 'ceramic-planters' } });
  const fiberstoneSub = await prisma.subcategory.findUnique({ where: { slug: 'fiberstone-planters' } });
  const specimenTreesSub = await prisma.subcategory.findUnique({ where: { slug: 'specimen-trees' } });
  const verticalGreenerySub = await prisma.subcategory.findUnique({ where: { slug: 'vertical-greenery' } });
  const fertilizersSub = await prisma.subcategory.findUnique({ where: { slug: 'fertilizers' } });
  const pestDefenseSub = await prisma.subcategory.findUnique({ where: { slug: 'pest-defense' } });

  // 2. Create Products
  const products = [
    // FLOWERS
    {
      name: 'Royal Cascade Phalaenopsis Orchid',
      slug: 'royal-cascade-phalaenopsis-orchid',
      description: 'The Royal Cascade Orchid is our signature botanical centerpiece, featuring twin cascading spikes of pristine porcelain-white petals. Hand-potted in a premium sphagnum moss medium inside an artisanal ceramic vessel, this exquisite specimen blooms continuously for 8 to 12 weeks with minimal care.',
      shortDescription: 'Twin-stem porcelain white orchid in an artisanal ceramic bowl.',
      sku: 'FLW-ORC-001',
      price: 2450,
      mrp: 2950,
      discount: 17,
      stock: 18,
      status: 'ACTIVE',
      isFeatured: true,
      isBestSeller: true,
      isNewArrival: false,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1566835261453-6258f1a14a60?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=1200&q=80',
      ]),
      categoryId: flowersCategory.id,
      subcategoryId: orchidsSub?.id,
      lightRequirement: 'Bright Indirect',
      wateringNeed: 'Moderate (Weekly)',
      difficulty: 'Beginner / Low-maintenance',
      petFriendly: true,
      plantSize: 'Medium (16-20")',
      suitableFor: 'Living Room, Office, Gifting',
      rating: 4.9,
      reviewCount: 38,
    },
    {
      name: 'Symphony Anthurium Crystallinum',
      slug: 'symphony-anthurium-crystallinum',
      description: 'A captivating specimen revered for its velvety heart-shaped emerald foliage interlaced with crystalline silver venation and elegant flowering spathes. Thrives in warm ambient spaces and rewards with year-round architectural foliage and blossoms.',
      shortDescription: 'Velvety emerald heart leaves with shimmering silver veins.',
      sku: 'FLW-ANT-002',
      price: 1850,
      mrp: 2200,
      discount: 16,
      stock: 12,
      status: 'ACTIVE',
      isFeatured: true,
      isBestSeller: false,
      isNewArrival: true,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1604762524889-3e2fccbc2c58?auto=format&fit=crop&w=1200&q=80',
      ]),
      categoryId: flowersCategory.id,
      subcategoryId: indoorFloweringSub?.id,
      lightRequirement: 'Medium',
      wateringNeed: 'Moderate (2-3x/week)',
      difficulty: 'Moderate',
      petFriendly: false,
      plantSize: 'Medium (12-16")',
      suitableFor: 'Living Room, Bedroom, Décor',
      rating: 4.8,
      reviewCount: 22,
    },
    {
      name: 'Heritage Royal Jasmine Sambac',
      slug: 'heritage-royal-jasmine-sambac',
      description: 'Our heritage multi-petaled Arabian Jasmine yields an intoxicating, serene aroma that fills morning air. Grown in nutrient-rich compost, ready to flower abundantly throughout spring, monsoon, and warm months.',
      shortDescription: 'Heavily fragrant multi-petaled pure white flowering jasmine.',
      sku: 'FLW-JAS-003',
      price: 890,
      mrp: 1150,
      discount: 22,
      stock: 25,
      status: 'ACTIVE',
      isFeatured: false,
      isBestSeller: true,
      isNewArrival: false,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=80',
      ]),
      categoryId: flowersCategory.id,
      subcategoryId: patioBloomsSub?.id,
      lightRequirement: 'Full Sun',
      wateringNeed: 'Moderate (Daily/Alternate)',
      difficulty: 'Beginner / Low-maintenance',
      petFriendly: true,
      plantSize: 'Large (2-3ft)',
      suitableFor: 'Balcony, Outdoor garden, Terrace',
      rating: 4.9,
      reviewCount: 54,
    },
    {
      name: 'Peace Lily Sovereign Grand',
      slug: 'peace-lily-sovereign-grand',
      description: 'The Sovereign Grand Peace Lily is a master air-purifier, featuring broad glossy deep-green leaves crowned with majestic porcelain white spathes. It naturally filters airborne toxins while maintaining a tranquil aesthetic presence.',
      shortDescription: 'Air-purifying statement foliage with towering white bloom spathes.',
      sku: 'FLW-PCE-004',
      price: 1290,
      mrp: 1550,
      discount: 17,
      stock: 30,
      status: 'ACTIVE',
      isFeatured: true,
      isBestSeller: true,
      isNewArrival: false,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1593482892290-f54927ae1bf6?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=1200&q=80',
      ]),
      categoryId: flowersCategory.id,
      subcategoryId: indoorFloweringSub?.id,
      lightRequirement: 'Low to Medium',
      wateringNeed: 'Low (Weekly)',
      difficulty: 'Beginner / Low-maintenance',
      petFriendly: false,
      plantSize: 'Medium (14-18")',
      suitableFor: 'Bedroom, Living Room, Air-purifying',
      rating: 4.8,
      reviewCount: 41,
    },

    // POTS & PLANTERS
    {
      name: 'Artisan Ribbed Terracotta Urn',
      slug: 'artisan-ribbed-terracotta-urn',
      description: 'Sculpted on traditional potter wheels using iron-rich earthen clay. The ribbed texture provides architectural depth, while porous clay walls allow plant roots to breathe and naturally regulate moisture.',
      shortDescription: 'Hand-thrown porous terracotta urn with linear flute detailing.',
      sku: 'POT-TER-001',
      price: 1750,
      mrp: 2100,
      discount: 17,
      stock: 20,
      status: 'ACTIVE',
      isFeatured: true,
      isBestSeller: true,
      isNewArrival: false,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=1200&q=80',
      ]),
      categoryId: potsCategory.id,
      subcategoryId: terracottaSub?.id,
      potMaterial: 'Terracotta',
      plantSize: 'Medium (10" Dia x 12" H)',
      suitableFor: 'Living Room, Balcony, Landscaping',
      rating: 4.9,
      reviewCount: 29,
    },
    {
      name: 'Kyoto Matte Sage Ceramic Vessel',
      slug: 'kyoto-matte-sage-ceramic-vessel',
      description: 'Inspired by Japanese wabi-sabi aesthetics, the Kyoto vessel features a tactile matte sage glaze with subtle iron speckling. Includes a matching drainage saucer to protect your hardwood and stone surfaces.',
      shortDescription: 'Minimalist stoneware ceramic pot with matte sage satin glaze.',
      sku: 'POT-CER-002',
      price: 2150,
      mrp: 2600,
      discount: 17,
      stock: 15,
      status: 'ACTIVE',
      isFeatured: true,
      isBestSeller: false,
      isNewArrival: true,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1598880940371-c756e015fea1?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=1200&q=80',
      ]),
      categoryId: potsCategory.id,
      subcategoryId: ceramicSub?.id,
      potMaterial: 'Ceramic',
      plantSize: 'Medium (9" Dia x 10" H)',
      suitableFor: 'Living Room, Bedroom, Office',
      rating: 4.9,
      reviewCount: 19,
    },
    {
      name: 'Monolith Architectural Fiberstone Planter',
      slug: 'monolith-architectural-fiberstone-planter',
      description: 'Engineered from crushed granite stone and mineral fiberglass, the Monolith delivers the monolithic grandeur of concrete at a fraction of the weight. UV-stabilized, frost-proof, and impervious to weather.',
      shortDescription: 'Lightweight ultra-durable stone composite architectural planter.',
      sku: 'POT-FIB-003',
      price: 4450,
      mrp: 5200,
      discount: 14,
      stock: 8,
      status: 'ACTIVE',
      isFeatured: true,
      isBestSeller: false,
      isNewArrival: false,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=1200&q=80',
      ]),
      categoryId: potsCategory.id,
      subcategoryId: fiberstoneSub?.id,
      potMaterial: 'Fiberstone',
      plantSize: 'Large (16" Dia x 22" H)',
      suitableFor: 'Landscaping, Terrace, Villa Entrance',
      rating: 5.0,
      reviewCount: 14,
    },

    // LANDSCAPING & SPECIMEN PLANTS
    {
      name: 'Majestic Fiddle Leaf Fig Specimen (Lyrata)',
      slug: 'majestic-fiddle-leaf-fig-specimen',
      description: 'A 5-foot sculptural specimen Ficus Lyrata with lush violin-shaped leaves. Acclimatized for indoor brilliance, this tree anchors any high-ceiling living space or architectural foyer with instant organic drama.',
      shortDescription: '5-foot acclimatized specimen tree with expansive leathery leaves.',
      sku: 'LND-FIG-001',
      price: 4890,
      mrp: 5900,
      discount: 17,
      stock: 7,
      status: 'ACTIVE',
      isFeatured: true,
      isBestSeller: true,
      isNewArrival: false,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1463320726281-696a485928c7?auto=format&fit=crop&w=1200&q=80',
      ]),
      categoryId: landscapingCategory.id,
      subcategoryId: specimenTreesSub?.id,
      lightRequirement: 'Bright Indirect',
      wateringNeed: 'Moderate (Weekly)',
      difficulty: 'Moderate',
      petFriendly: false,
      plantSize: 'Specimen (5ft - 6ft)',
      suitableFor: 'Living Room, Office, Landscaping, Décor',
      rating: 4.9,
      reviewCount: 32,
    },
    {
      name: 'Monstera Deliciosa Giant Form',
      slug: 'monstera-deliciosa-giant-form',
      description: 'Mature Swiss Cheese plant with deep natural fenestrations on massive 18-inch emerald leaves. Trained on an organic coir totem pole, ready to transform any corner into a tropical sanctuary.',
      shortDescription: 'Mature fenestrated tropical foliage on organic coir moss pole.',
      sku: 'LND-MON-002',
      price: 3200,
      mrp: 3800,
      discount: 16,
      stock: 11,
      status: 'ACTIVE',
      isFeatured: true,
      isBestSeller: true,
      isNewArrival: false,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=1200&q=80',
      ]),
      categoryId: landscapingCategory.id,
      subcategoryId: specimenTreesSub?.id,
      lightRequirement: 'Bright Indirect',
      wateringNeed: 'Moderate (Weekly)',
      difficulty: 'Beginner / Low-maintenance',
      petFriendly: false,
      plantSize: 'Large (3ft - 4ft)',
      suitableFor: 'Living Room, Balcony, Landscaping',
      rating: 4.8,
      reviewCount: 46,
    },
    {
      name: 'Emerald Cascade English Ivy Living Screen',
      slug: 'emerald-cascade-english-ivy-living-screen',
      description: 'Trained on an architectural stainless trellis, our lush Hedera Helix forms a dense evergreen acoustic and visual privacy screen ideal for terrace gardens, balcony dividers, and vertical courtyard accents.',
      shortDescription: 'Architectural evergreen climber trained on custom privacy trellis.',
      sku: 'LND-IVY-003',
      price: 2850,
      mrp: 3400,
      discount: 16,
      stock: 9,
      status: 'ACTIVE',
      isFeatured: false,
      isBestSeller: false,
      isNewArrival: true,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1558904541-efa8c4a08931?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=1200&q=80',
      ]),
      categoryId: landscapingCategory.id,
      subcategoryId: verticalGreenerySub?.id,
      lightRequirement: 'Medium to Full Sun',
      wateringNeed: 'Moderate (2x/week)',
      difficulty: 'Beginner / Low-maintenance',
      petFriendly: false,
      plantSize: 'Large (4ft Trellis)',
      suitableFor: 'Balcony, Landscaping, Terrace',
      rating: 4.7,
      reviewCount: 18,
    },

    // PLANT CARE & NUTRITION
    {
      name: 'Organic Cold-Pressed Neem Defense Elixir (500ml)',
      slug: 'organic-cold-pressed-neem-defense-elixir',
      description: 'Triple-filtered 100% pure cold-pressed Indian neem oil infused with botanical surfactants for instant emulsification. Eliminates spider mites, aphids, mealybugs, and fungal spore formation without harming pollinators.',
      shortDescription: 'Bio-active botanical pest shield and foliage gloss formula.',
      sku: 'CAR-NEM-001',
      price: 650,
      mrp: 799,
      discount: 19,
      stock: 45,
      status: 'ACTIVE',
      isFeatured: true,
      isBestSeller: true,
      isNewArrival: false,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1200&q=80',
      ]),
      categoryId: careCategory.id,
      subcategoryId: pestDefenseSub?.id,
      suitableFor: 'Plant Doctor Recommended, All Plants',
      rating: 4.9,
      reviewCount: 68,
    },
    {
      name: 'Bio-Gold Seaweed Microbial Tonic (1 Litre)',
      slug: 'bio-gold-seaweed-microbial-tonic',
      description: 'Concentrated Ascophyllum Nodosum cold marine kelp liquid fertilizer loaded with 60+ trace minerals, auxins, and beneficial micro-flora. Rapidly reverses yellowing foliage, encourages prolific flowering, and boosts root vigor.',
      shortDescription: 'Concentrated marine kelp tonic for lush greening and root vitality.',
      sku: 'CAR-FER-002',
      price: 850,
      mrp: 1050,
      discount: 19,
      stock: 40,
      status: 'ACTIVE',
      isFeatured: true,
      isBestSeller: true,
      isNewArrival: false,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1200&q=80',
      ]),
      categoryId: careCategory.id,
      subcategoryId: fertilizersSub?.id,
      suitableFor: 'Plant Doctor Recommended, Flowering, Landscaping',
      rating: 5.0,
      reviewCount: 82,
    },
  ];

  for (const item of products) {
    const product = await prisma.product.create({
      data: item,
    });

    // Add sample variants for select products
    if (item.slug.includes('orchid')) {
      await prisma.productVariant.createMany({
        data: [
          { productId: product.id, name: 'Single Spike Ceramic (14" Tall)', sku: `${product.sku}-S`, price: 1950, mrp: 2350, stock: 10 },
          { productId: product.id, name: 'Double Spike Luxury Bowl (20" Tall)', sku: `${product.sku}-L`, price: 2450, mrp: 2950, stock: 8 },
        ],
      });
    } else if (item.slug.includes('terracotta')) {
      await prisma.productVariant.createMany({
        data: [
          { productId: product.id, name: '8 Inch Diameter (Tabletop)', sku: `${product.sku}-8IN`, price: 1250, mrp: 1500, stock: 12 },
          { productId: product.id, name: '12 Inch Diameter (Floor Stand)', sku: `${product.sku}-12IN`, price: 1750, mrp: 2100, stock: 8 },
        ],
      });
    }
  }

  console.log(`✅ Seeded ${products.length} luxury products and category structures.`);
}

main()
  .catch((e) => {
    console.error('❌ Error during database seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
