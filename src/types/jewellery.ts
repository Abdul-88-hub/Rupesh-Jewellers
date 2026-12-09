export type EnquiryType = 'general' | 'product' | 'custom' | 'store-visit';
export type EnquiryStatus = 'new' | 'contacted' | 'resolved';

export interface Category {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  imageUrl: string;
  displayOrder: number;
  active: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  categorySlug: string;
  categoryName: string;
  jewelleryType: string;
  metalColour: string;
  designStyle: string;
  occasion: string;
  description: string;
  images: string[];
  verifiedSpecs: string;
  isSamplePreview: boolean;
  featured: boolean;
  published: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface Banner {
  id: string;
  key: string;
  headline: string;
  subheadline: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  imageUrl: string;
  active: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface Review {
  id: string;
  authorName: string;
  theme: string;
  quote: string;
  rating: number;
  sourceLabel: string;
  isVerifiedPermission: boolean;
  published: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface Enquiry {
  id: string;
  fullName: string;
  phone: string;
  interestedIn: string;
  message: string;
  enquiryType: EnquiryType;
  productId?: string;
  productName?: string;
  status: EnquiryStatus;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export const FIELD_LIMITS = {
  slugMax: 120,
  categorySlugMax: 80,
  nameMax: 120,
  shortDescMax: 220,
  descriptionMax: 1200,
  verifiedSpecsMax: 500,
  imageUrlMax: 500,
  fullNameMin: 2,
  fullNameMax: 100,
  phoneMin: 7,
  phoneMax: 25,
  interestedInMax: 120,
  messageMin: 5,
  messageMax: 1500,
  bannerHeadlineMax: 140,
  bannerSubheadlineMax: 320,
  quoteMax: 600,
} as const;

export const PHONE_REGEX = /^[0-9+\-\s()]{7,25}$/;
export const SLUG_REGEX = /^[a-z0-9-]+$/;

export function toSlug(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, FIELD_LIMITS.slugMax);
}

export interface EnquiryInput {
  fullName: string;
  phone: string;
  interestedIn: string;
  message: string;
  enquiryType: EnquiryType;
  productId?: string;
  productName?: string;
}

export function validateEnquiryInput(input: EnquiryInput): string | null {
  const name = input.fullName.trim();
  const phone = input.phone.trim();
  const interest = input.interestedIn.trim();
  const msg = input.message.trim();

  if (name.length < FIELD_LIMITS.fullNameMin || name.length > FIELD_LIMITS.fullNameMax) {
    return `Please enter your name (${FIELD_LIMITS.fullNameMin}–${FIELD_LIMITS.fullNameMax} characters).`;
  }
  if (!PHONE_REGEX.test(phone)) {
    return 'Please enter a valid mobile or phone number (digits, +, spaces, or hyphens).';
  }
  if (interest.length < 2 || interest.length > FIELD_LIMITS.interestedInMax) {
    return 'Please specify what jewellery or service you are interested in.';
  }
  if (msg.length < FIELD_LIMITS.messageMin || msg.length > FIELD_LIMITS.messageMax) {
    return `Please include a brief message (${FIELD_LIMITS.messageMin}–${FIELD_LIMITS.messageMax} characters).`;
  }
  return null;
}
