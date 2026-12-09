import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  DEFAULT_CATEGORIES,
  DEFAULT_HERO_BANNER,
  DEFAULT_PRODUCTS,
} from '../data/storeInfo';
import {
  FIELD_LIMITS,
  toSlug,
  validateEnquiryInput,
  type Banner,
  type Category,
  type Enquiry,
  type EnquiryInput,
  type EnquiryStatus,
  type Product,
  type Review,
} from '../types/jewellery';
import { auth, db, handleFirestoreError, OperationType } from './firebase';

function makeDocId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}-${Date.now()}-${rand}`.replace(/[^a-zA-Z0-9_-]/g, '');
}

export interface PublicStorefrontData {
  categories: Category[];
  products: Product[];
  banner: Banner;
  reviews: Review[];
  fromFirestore: boolean;
}

export async function fetchPublicStorefrontData(): Promise<PublicStorefrontData> {
  try {
    const [catSnap, prodSnap, bannerSnap, revSnap] = await Promise.all([
      getDocs(
        query(collection(db, 'categories'), where('active', '==', true), limit(25))
      ),
      getDocs(
        query(collection(db, 'products'), where('published', '==', true), limit(80))
      ),
      getDocs(
        query(collection(db, 'banners'), where('active', '==', true), limit(5))
      ),
      getDocs(
        query(collection(db, 'reviews'), where('published', '==', true), limit(30))
      ),
    ]);

    const categories = catSnap.docs
      .map((d) => ({ id: d.id, ...(d.data() as Omit<Category, 'id'>) }))
      .sort((a, b) => a.displayOrder - b.displayOrder);

    const products = prodSnap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<Product, 'id'>),
    }));

    const banners = bannerSnap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<Banner, 'id'>),
    }));

    const reviews = revSnap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<Review, 'id'>),
    }));

    const hasStorefrontDocs =
      categories.length > 0 || products.length > 0 || banners.length > 0;

    return {
      categories: categories.length > 0 ? categories : DEFAULT_CATEGORIES,
      products: products.length > 0 ? products : DEFAULT_PRODUCTS,
      banner: banners[0] ?? DEFAULT_HERO_BANNER,
      reviews,
      fromFirestore: hasStorefrontDocs,
    };
  } catch (error) {
    console.warn('Unable to load live storefront data, using preview defaults:', error);
    return {
      categories: DEFAULT_CATEGORIES,
      products: DEFAULT_PRODUCTS,
      banner: DEFAULT_HERO_BANNER,
      reviews: [],
      fromFirestore: false,
    };
  }
}

export async function submitEnquiry(input: EnquiryInput): Promise<string> {
  const validationError = validateEnquiryInput(input);
  if (validationError) {
    throw new Error(validationError);
  }

  const enquiryId = makeDocId('enq');
  const payload: Record<string, unknown> = {
    fullName: input.fullName.trim().slice(0, FIELD_LIMITS.fullNameMax),
    phone: input.phone.trim().slice(0, FIELD_LIMITS.phoneMax),
    interestedIn: input.interestedIn.trim().slice(0, FIELD_LIMITS.interestedInMax),
    message: input.message.trim().slice(0, FIELD_LIMITS.messageMax),
    enquiryType: input.enquiryType,
    status: 'new',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  if (input.productId && input.productId.trim()) {
    payload.productId = input.productId.trim().slice(0, 128);
  }
  if (input.productName && input.productName.trim()) {
    payload.productName = input.productName.trim().slice(0, 140);
  }

  try {
    await setDoc(doc(db, 'enquiries', enquiryId), payload);
    return enquiryId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `enquiries/${enquiryId}`);
  }
}

export interface AdminCmsData {
  categories: Category[];
  products: Product[];
  banners: Banner[];
  reviews: Review[];
  enquiries: Enquiry[];
  seeded: boolean;
}

export async function fetchAdminCmsData(): Promise<AdminCmsData> {
  const [catSnap, prodSnap, bannerSnap, revSnap, enqSnap, metaSnap] = await Promise.all([
    getDocs(query(collection(db, 'categories'), limit(50))).catch((e) =>
      handleFirestoreError(e, OperationType.LIST, 'categories')
    ),
    getDocs(query(collection(db, 'products'), limit(120))).catch((e) =>
      handleFirestoreError(e, OperationType.LIST, 'products')
    ),
    getDocs(query(collection(db, 'banners'), limit(10))).catch((e) =>
      handleFirestoreError(e, OperationType.LIST, 'banners')
    ),
    getDocs(query(collection(db, 'reviews'), limit(50))).catch((e) =>
      handleFirestoreError(e, OperationType.LIST, 'reviews')
    ),
    getDocs(query(collection(db, 'enquiries'), limit(100))).catch((e) =>
      handleFirestoreError(e, OperationType.LIST, 'enquiries')
    ),
    getDoc(doc(db, 'meta', 'seedStatus')).catch((e) =>
      handleFirestoreError(e, OperationType.GET, 'meta/seedStatus')
    ),
  ]);

  return {
    categories: catSnap.docs
      .map((d) => ({ id: d.id, ...(d.data() as Omit<Category, 'id'>) }))
      .sort((a, b) => a.displayOrder - b.displayOrder),
    products: prodSnap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<Product, 'id'>),
    })),
    banners: bannerSnap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<Banner, 'id'>),
    })),
    reviews: revSnap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<Review, 'id'>),
    })),
    enquiries: enqSnap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<Enquiry, 'id'>),
    })),
    seeded: Boolean(metaSnap.exists() && metaSnap.data()?.seeded),
  };
}

export async function seedInitialCatalogueOnce(): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Admin sign-in required.');

  const batch = writeBatch(db);
  const now = serverTimestamp();

  for (const cat of DEFAULT_CATEGORIES) {
    batch.set(doc(db, 'categories', cat.id), {
      slug: cat.slug,
      name: cat.name,
      shortDescription: cat.shortDescription,
      imageUrl: cat.imageUrl,
      displayOrder: cat.displayOrder,
      active: cat.active,
      createdAt: now,
      updatedAt: now,
    });
  }

  for (const prod of DEFAULT_PRODUCTS) {
    batch.set(doc(db, 'products', prod.id), {
      slug: prod.slug,
      name: prod.name,
      categorySlug: prod.categorySlug,
      categoryName: prod.categoryName,
      jewelleryType: prod.jewelleryType,
      metalColour: prod.metalColour,
      designStyle: prod.designStyle,
      occasion: prod.occasion,
      description: prod.description,
      images: prod.images,
      verifiedSpecs: prod.verifiedSpecs,
      isSamplePreview: prod.isSamplePreview,
      featured: prod.featured,
      published: prod.published,
      createdAt: now,
      updatedAt: now,
    });
  }

  batch.set(doc(db, 'banners', DEFAULT_HERO_BANNER.id), {
    key: DEFAULT_HERO_BANNER.key,
    headline: DEFAULT_HERO_BANNER.headline,
    subheadline: DEFAULT_HERO_BANNER.subheadline,
    primaryCtaLabel: DEFAULT_HERO_BANNER.primaryCtaLabel,
    secondaryCtaLabel: DEFAULT_HERO_BANNER.secondaryCtaLabel,
    imageUrl: DEFAULT_HERO_BANNER.imageUrl,
    active: DEFAULT_HERO_BANNER.active,
    createdAt: now,
    updatedAt: now,
  });

  batch.set(doc(db, 'meta', 'seedStatus'), {
    seeded: true,
    seededBy: uid,
    seededAt: now,
  });

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'batch-seed');
  }
}

export async function saveProduct(
  product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }
): Promise<string> {
  const isNew = !product.id;
  const id = product.id || makeDocId('prod');
  const slug = toSlug(product.slug || product.name) || id;
  const cleanedImages = product.images
    .map((url) => url.trim().slice(0, FIELD_LIMITS.imageUrlMax))
    .filter(Boolean)
    .slice(0, 6);

  if (cleanedImages.length === 0) {
    throw new Error('At least one product image URL or path is required.');
  }

  const basePayload = {
    slug,
    name: product.name.trim().slice(0, FIELD_LIMITS.nameMax),
    categorySlug: toSlug(product.categorySlug) || 'gold-jewellery',
    categoryName: product.categoryName.trim().slice(0, 80),
    jewelleryType: product.jewelleryType.trim().slice(0, 60),
    metalColour: product.metalColour.trim().slice(0, 40),
    designStyle: product.designStyle.trim().slice(0, 60),
    occasion: product.occasion.trim().slice(0, 60),
    description: product.description.trim().slice(0, FIELD_LIMITS.descriptionMax),
    images: cleanedImages,
    verifiedSpecs: product.verifiedSpecs.trim().slice(0, FIELD_LIMITS.verifiedSpecsMax),
    isSamplePreview: Boolean(product.isSamplePreview),
    featured: Boolean(product.featured),
    published: Boolean(product.published),
    updatedAt: serverTimestamp(),
  };

  try {
    if (isNew) {
      await setDoc(doc(db, 'products', id), {
        ...basePayload,
        createdAt: serverTimestamp(),
      });
    } else {
      await updateDoc(doc(db, 'products', id), basePayload);
    }
    return id;
  } catch (error) {
    handleFirestoreError(
      error,
      isNew ? OperationType.CREATE : OperationType.UPDATE,
      `products/${id}`
    );
  }
}

export async function deleteProduct(productId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'products', productId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `products/${productId}`);
  }
}

export async function saveCategory(category: Category): Promise<void> {
  const id = category.id || toSlug(category.slug || category.name);
  const payload = {
    slug: toSlug(category.slug || category.name),
    name: category.name.trim().slice(0, 80),
    shortDescription: category.shortDescription.trim().slice(0, FIELD_LIMITS.shortDescMax),
    imageUrl: category.imageUrl.trim().slice(0, FIELD_LIMITS.imageUrlMax),
    displayOrder: Number(category.displayOrder) || 1,
    active: Boolean(category.active),
    updatedAt: serverTimestamp(),
  };

  try {
    const existingSnap = await getDoc(doc(db, 'categories', id));
    if (existingSnap.exists()) {
      await updateDoc(doc(db, 'categories', id), payload);
    } else {
      await setDoc(doc(db, 'categories', id), {
        ...payload,
        createdAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `categories/${id}`);
  }
}

export async function saveBanner(banner: Banner): Promise<void> {
  const id = banner.id || 'hero-primary';
  const payload = {
    key: toSlug(banner.key || 'hero-primary'),
    headline: banner.headline.trim().slice(0, FIELD_LIMITS.bannerHeadlineMax),
    subheadline: banner.subheadline.trim().slice(0, FIELD_LIMITS.bannerSubheadlineMax),
    primaryCtaLabel: banner.primaryCtaLabel.trim().slice(0, 40),
    secondaryCtaLabel: banner.secondaryCtaLabel.trim().slice(0, 40),
    imageUrl: banner.imageUrl.trim().slice(0, FIELD_LIMITS.imageUrlMax),
    active: Boolean(banner.active),
    updatedAt: serverTimestamp(),
  };

  try {
    const existingSnap = await getDoc(doc(db, 'banners', id));
    if (existingSnap.exists()) {
      await updateDoc(doc(db, 'banners', id), payload);
    } else {
      await setDoc(doc(db, 'banners', id), {
        ...payload,
        createdAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `banners/${id}`);
  }
}

export async function saveReview(
  review: Omit<Review, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }
): Promise<string> {
  const isNew = !review.id;
  const id = review.id || makeDocId('rev');
  const payload = {
    authorName: review.authorName.trim().slice(0, 80),
    theme: review.theme.trim().slice(0, 80),
    quote: review.quote.trim().slice(0, FIELD_LIMITS.quoteMax),
    rating: Math.min(5, Math.max(1, Number(review.rating) || 5)),
    sourceLabel: review.sourceLabel.trim().slice(0, 60),
    isVerifiedPermission: Boolean(review.isVerifiedPermission),
    published: Boolean(review.published),
    updatedAt: serverTimestamp(),
  };

  try {
    if (isNew) {
      await setDoc(doc(db, 'reviews', id), {
        ...payload,
        createdAt: serverTimestamp(),
      });
    } else {
      await updateDoc(doc(db, 'reviews', id), payload);
    }
    return id;
  } catch (error) {
    handleFirestoreError(
      error,
      isNew ? OperationType.CREATE : OperationType.UPDATE,
      `reviews/${id}`
    );
  }
}

export async function deleteReview(reviewId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'reviews', reviewId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `reviews/${reviewId}`);
  }
}

export async function updateEnquiryStatus(
  enquiryId: string,
  status: EnquiryStatus
): Promise<void> {
  try {
    await updateDoc(doc(db, 'enquiries', enquiryId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `enquiries/${enquiryId}`);
  }
}

export async function deleteEnquiry(enquiryId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'enquiries', enquiryId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `enquiries/${enquiryId}`);
  }
}
