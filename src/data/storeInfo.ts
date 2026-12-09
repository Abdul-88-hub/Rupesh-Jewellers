import heroShowcaseImg from '../assets/images/hero_jewellery_showcase_1796748669437.jpg';
import yellowGoldImg from '../assets/images/collection_yellow_gold_1796748669491.jpg';
import roseGoldImg from '../assets/images/collection_rose_gold_1796748670444.jpg';
import engagementRingsImg from '../assets/images/collection_engagement_rings_1796748670178.jpg';
import silverJewelleryImg from '../assets/images/collection_silver_jewellery_1796748671194.jpg';
import customAtelierImg from '../assets/images/custom_craftsmanship_atelier_1796748670384.jpg';
import type { Banner, Category, Product, Review } from '../types/jewellery';

export const STORE_INFO = {
  brandName: 'Rupesh Jewellers',
  hindiName: 'रुपेश ज्वेलर्स',
  category: 'Jewellery Store',
  rating: '4.8',
  ratingOutOf: '5',
  totalReviews: 87,
  addressLine1: 'Shop No. 32/33, Parekh Road, Vijaykar Wadi',
  addressLine2: 'Malad West, Mumbai, Maharashtra 400064, India',
  fullAddress:
    'Shop No. 32/33, Parekh Road, Vijaykar Wadi, Malad West, Mumbai, Maharashtra 400064, India',
  phoneDisplay: '+91 99201 29951',
  phoneHref: 'tel:+919920129951',
  services: ['In-store Shopping', 'Delivery'] as const,
  hoursNote:
    'Google Business listing notes opening at 10:30 AM on Wednesday. Please call +91 99201 29951 to confirm daily showroom timings before visiting.',
  directionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Rupesh+Jewellers+Shop+No+32+33+Parekh+Road+Vijaykar+Wadi+Malad+West+Mumbai+400064',
  googleMapsQuery:
    'Rupesh Jewellers, Shop No. 32/33, Parekh Road, Vijaykar Wadi, Malad West, Mumbai, Maharashtra 400064',
  fallbackQuery: 'Parekh Road, Vijaykar Wadi, Malad West, Mumbai 400064',
} as const;

export const GENERATED_ASSETS = {
  hero: heroShowcaseImg,
  yellowGold: yellowGoldImg,
  roseGold: roseGoldImg,
  engagement: engagementRingsImg,
  silver: silverJewelleryImg,
  customAtelier: customAtelierImg,
} as const;

const LEGACY_ASSET_MAP: Record<string, string> = {
  '/src/assets/images/hero_jewellery_showcase_1796748669437.jpg': heroShowcaseImg,
  '/src/assets/images/collection_yellow_gold_1796748669491.jpg': yellowGoldImg,
  '/src/assets/images/collection_rose_gold_1796748670444.jpg': roseGoldImg,
  '/src/assets/images/collection_engagement_rings_1796748670178.jpg': engagementRingsImg,
  '/src/assets/images/collection_silver_jewellery_1796748671194.jpg': silverJewelleryImg,
  '/src/assets/images/custom_craftsmanship_atelier_1796748670384.jpg': customAtelierImg,
};

export function resolveImageSrc(src?: string): string {
  if (!src) return '';
  if (LEGACY_ASSET_MAP[src]) return LEGACY_ASSET_MAP[src];
  if (src.startsWith('/src/assets/')) {
    return `.${src}`;
  }
  return src;
}

export const DEFAULT_HERO_BANNER: Banner = {
  id: 'hero-primary',
  key: 'hero-primary',
  headline: 'Jewellery That Makes Every Moment Special.',
  subheadline:
    'Discover beautiful jewellery designs, personalised creations and a shopping experience built on trust and transparency.',
  primaryCtaLabel: 'Explore Collections',
  secondaryCtaLabel: 'Contact Us',
  imageUrl: GENERATED_ASSETS.hero,
  active: true,
};

export const DEFAULT_CATEGORIES: Category[] = [
  {
    id: 'gold-jewellery',
    slug: 'gold-jewellery',
    name: 'Gold Jewellery',
    shortDescription:
      'Timeless yellow gold designs crafted for celebrations, family milestones, and everyday elegance.',
    imageUrl: GENERATED_ASSETS.yellowGold,
    displayOrder: 1,
    active: true,
  },
  {
    id: 'rose-gold-jewellery',
    slug: 'rose-gold-jewellery',
    name: 'Rose Gold Jewellery',
    shortDescription:
      'Warm, contemporary rose gold rings, pendants, and delicate accents appreciated by our visitors.',
    imageUrl: GENERATED_ASSETS.roseGold,
    displayOrder: 2,
    active: true,
  },
  {
    id: 'engagement-rings',
    slug: 'engagement-rings',
    name: 'Engagement Rings',
    shortDescription:
      'Unique engagement ring designs in yellow gold and rose gold tailored to mark your milestone.',
    imageUrl: GENERATED_ASSETS.engagement,
    displayOrder: 3,
    active: true,
  },
  {
    id: 'silver-jewellery',
    slug: 'silver-jewellery',
    name: 'Silver Jewellery',
    shortDescription:
      'Refined silver bangles, chains, and gift-worthy creations suited to both traditional and modern tastes.',
    imageUrl: GENERATED_ASSETS.silver,
    displayOrder: 4,
    active: true,
  },
  {
    id: 'custom-jewellery-designs',
    slug: 'custom-jewellery-designs',
    name: 'Custom Jewellery Designs',
    shortDescription:
      'Personalised pieces shaped around your design vision, preferences, and special occasions.',
    imageUrl: GENERATED_ASSETS.customAtelier,
    displayOrder: 5,
    active: true,
  },
  {
    id: 'necklaces',
    slug: 'necklaces',
    name: 'Necklaces',
    shortDescription:
      'Statement bridal sets and graceful everyday neckpieces available for in-store viewing and enquiry.',
    imageUrl: '',
    displayOrder: 6,
    active: true,
  },
  {
    id: 'earrings',
    slug: 'earrings',
    name: 'Earrings',
    shortDescription:
      'Classic jhumkas, studs, and contemporary drops curated across yellow gold, rose gold, and silver.',
    imageUrl: '',
    displayOrder: 7,
    active: true,
  },
  {
    id: 'chains',
    slug: 'chains',
    name: 'Chains',
    shortDescription:
      'Versatile everyday and occasion chains discussed transparently with complete rate clarity.',
    imageUrl: '',
    displayOrder: 8,
    active: true,
  },
];

export const DEFAULT_PRODUCTS: Product[] = [
  {
    id: 'sample-gold-engagement-ring',
    slug: 'gold-engagement-ring-preview',
    name: 'Gold Engagement Ring',
    categorySlug: 'engagement-rings',
    categoryName: 'Engagement Rings',
    jewelleryType: 'Ring',
    metalColour: 'Yellow Gold',
    designStyle: 'Solitaire Classic',
    occasion: 'Engagement',
    description:
      'Representative sample showcase of a classic yellow gold engagement ring. Visit Rupesh Jewellers in Malad West or enquire directly to explore current in-store ring designs and custom sizing options.',
    images: [GENERATED_ASSETS.engagement, GENERATED_ASSETS.customAtelier],
    verifiedSpecs: '',
    isSamplePreview: true,
    featured: true,
    published: true,
  },
  {
    id: 'sample-rose-gold-ring',
    slug: 'rose-gold-ring-and-pendant-preview',
    name: 'Rose Gold Ring & Pendant',
    categorySlug: 'rose-gold-jewellery',
    categoryName: 'Rose Gold Jewellery',
    jewelleryType: 'Ring & Pendant',
    metalColour: 'Rose Gold',
    designStyle: 'Contemporary Minimalist',
    occasion: 'Daily & Gifting',
    description:
      'Representative sample showcase featuring contemporary rose gold craftsmanship. Contact our store team to view available rose gold collections or discuss a personalised design.',
    images: [GENERATED_ASSETS.roseGold],
    verifiedSpecs: '',
    isSamplePreview: true,
    featured: true,
    published: true,
  },
  {
    id: 'sample-traditional-gold-necklace',
    slug: 'traditional-gold-necklace-preview',
    name: 'Traditional Gold Necklace',
    categorySlug: 'gold-jewellery',
    categoryName: 'Gold Jewellery',
    jewelleryType: 'Necklace Set',
    metalColour: 'Yellow Gold',
    designStyle: 'Heritage Filigree',
    occasion: 'Wedding & Festive',
    description:
      'Representative sample showcase of an intricate traditional yellow gold necklace and matching earrings. Enquire with our staff for current designs, transparent gold rate breakdowns, and making charge details.',
    images: [GENERATED_ASSETS.yellowGold, GENERATED_ASSETS.hero],
    verifiedSpecs: '',
    isSamplePreview: true,
    featured: true,
    published: true,
  },
  {
    id: 'sample-elegant-gold-earrings',
    slug: 'elegant-gold-earrings-preview',
    name: 'Elegant Gold Earrings',
    categorySlug: 'earrings',
    categoryName: 'Earrings',
    jewelleryType: 'Earrings',
    metalColour: 'Yellow Gold',
    designStyle: 'Traditional Jhumka',
    occasion: 'Festive & Celebration',
    description:
      'Representative sample showcase highlighting handcrafted gold jhumka silhouettes. Call or visit our Parekh Road showroom to browse our full earrings selection in person.',
    images: [GENERATED_ASSETS.yellowGold],
    verifiedSpecs: '',
    isSamplePreview: true,
    featured: true,
    published: true,
  },
  {
    id: 'sample-silver-jewellery-design',
    slug: 'silver-jewellery-design-preview',
    name: 'Silver Jewellery Design',
    categorySlug: 'silver-jewellery',
    categoryName: 'Silver Jewellery',
    jewelleryType: 'Bangles & Chain',
    metalColour: 'Silver',
    designStyle: 'Artisanal Polished',
    occasion: 'Gifting & Everyday',
    description:
      'Representative sample showcase of our silver jewellery collection, including bangles, rings, and fine chains. Enquire for current silver articles available in-store and for delivery.',
    images: [GENERATED_ASSETS.silver],
    verifiedSpecs: '',
    isSamplePreview: true,
    featured: true,
    published: true,
  },
  {
    id: 'sample-customised-jewellery',
    slug: 'customised-jewellery-preview',
    name: 'Customised Jewellery Creation',
    categorySlug: 'custom-jewellery-designs',
    categoryName: 'Custom Jewellery Designs',
    jewelleryType: 'Bespoke Commission',
    metalColour: 'Yellow or Rose Gold',
    designStyle: 'Made to Order',
    occasion: 'Milestone & Bridal',
    description:
      'Representative sample showcase of our bespoke jewellery design process. Share a reference sketch or your personal idea with our team to discuss custom crafting and timeline.',
    images: [GENERATED_ASSETS.customAtelier, GENERATED_ASSETS.engagement],
    verifiedSpecs: '',
    isSamplePreview: true,
    featured: true,
    published: true,
  },
];

export const TRUST_PILLARS = [
  {
    number: '01',
    title: 'Transparent Gold Rate Information',
    description:
      'Clear and detailed information about gold rates to help customers make informed decisions.',
  },
  {
    number: '02',
    title: 'Beautiful Jewellery Designs',
    description:
      'Explore unique designs and jewellery styles across Rose Gold, Yellow Gold, and Silver for different occasions.',
  },
  {
    number: '03',
    title: 'Personalised Assistance',
    description:
      'Helpful, polite, and friendly guidance while selecting jewellery tailored to your preferences.',
  },
  {
    number: '04',
    title: 'Custom Design Enquiries',
    description:
      'Discuss your preferred designs, engagement rings, and personalised jewellery requirements directly with our team.',
  },
  {
    number: '05',
    title: 'Honest Customer Dealings',
    description:
      'A customer experience built around transparency, reasonable making charges, timely delivery, and lasting trust.',
  },
] as const;

export const GOOGLE_PROFILE_REVIEW_THEMES = [
  {
    id: 'theme-transparent-dealings',
    theme: 'Transparent & Honest Dealings',
    summary:
      'Customers consistently highlight clear, detailed explanations of gold rates and reasonable making charges before every purchase.',
    sourceLabel: 'Google Business Profile Summary · 4.8/5 (87 Reviews)',
  },
  {
    id: 'theme-long-term-trust',
    theme: 'Long-Term Customer Relationships',
    summary:
      'Families return across milestones—including customer feedback noting over 13 years of trusted association with Rupesh Jewellers.',
    sourceLabel: 'Google Business Profile Summary · 4.8/5 (87 Reviews)',
  },
  {
    id: 'theme-rose-yellow-silver',
    theme: 'Rose Gold, Yellow Gold & Silver Designs',
    summary:
      'Reviewers appreciate the variety of unique engagement rings, rose gold pieces, traditional yellow gold jewellery, and silver collections.',
    sourceLabel: 'Google Business Profile Summary · 4.8/5 (87 Reviews)',
  },
  {
    id: 'theme-service-delivery',
    theme: 'Helpful Staff & Timely Delivery',
    summary:
      'Visitors note polite, personalised guidance from the owner and staff along with dependable quality and timely delivery on custom orders.',
    sourceLabel: 'Google Business Profile Summary · 4.8/5 (87 Reviews)',
  },
] as const;

export const DEFAULT_REVIEWS: Review[] = [];

export const SUGGESTED_SEARCHES = [
  'Engagement Ring',
  'Rose Gold',
  'Yellow Gold Necklace',
  'Silver Jewellery',
  'Custom Design',
  'Earrings',
] as const;
