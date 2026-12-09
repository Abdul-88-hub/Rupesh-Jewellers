import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import {
  DEFAULT_CATEGORIES,
  DEFAULT_HERO_BANNER,
  DEFAULT_PRODUCTS,
} from '../data/storeInfo';
import { auth, db } from '../lib/firebase';
import { fetchPublicStorefrontData } from '../lib/firestoreService';
import type { Banner, Category, EnquiryType, Product, Review } from '../types/jewellery';

export interface EnquiryModalPayload {
  title: string;
  subtitle?: string;
  enquiryType: EnquiryType;
  interestedIn: string;
  productId?: string;
  productName?: string;
}

interface StoreContextValue {
  categories: Category[];
  products: Product[];
  banner: Banner;
  reviews: Review[];
  fromFirestore: boolean;
  loadingStorefront: boolean;
  refreshStorefront: () => Promise<void>;
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  enquiryModal: EnquiryModalPayload | null;
  openEnquiryModal: (payload?: Partial<EnquiryModalPayload>) => void;
  closeEnquiryModal: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const BOOTSTRAP_ADMIN_EMAIL = 'abdulsiddiqui8844@gmail.com';

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [categories, setCategories] = useState<Category[]>(DEFAULT_CATEGORIES);
  const [products, setProducts] = useState<Product[]>(DEFAULT_PRODUCTS);
  const [banner, setBanner] = useState<Banner>(DEFAULT_HERO_BANNER);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [fromFirestore, setFromFirestore] = useState(false);
  const [loadingStorefront, setLoadingStorefront] = useState(true);

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  const [searchOpen, setSearchOpen] = useState(false);
  const [enquiryModal, setEnquiryModal] = useState<EnquiryModalPayload | null>(null);

  const refreshStorefront = useCallback(async () => {
    setLoadingStorefront(true);
    try {
      const data = await fetchPublicStorefrontData();
      setCategories(data.categories);
      setProducts(data.products);
      setBanner(data.banner);
      setReviews(data.reviews);
      setFromFirestore(data.fromFirestore);
    } finally {
      setLoadingStorefront(false);
    }
  }, []);

  useEffect(() => {
    void refreshStorefront();
  }, [refreshStorefront]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (!nextUser) {
        setIsAdmin(false);
        setAuthReady(true);
        return;
      }

      if (nextUser.emailVerified && nextUser.email === BOOTSTRAP_ADMIN_EMAIL) {
        setIsAdmin(true);
        setAuthReady(true);
        return;
      }

      try {
        const adminSnap = await getDoc(doc(db, 'admins', nextUser.uid));
        setIsAdmin(Boolean(nextUser.emailVerified && adminSnap.exists()));
      } catch {
        setIsAdmin(false);
      } finally {
        setAuthReady(true);
      }
    });
    return unsub;
  }, []);

  const signInWithGoogle = useCallback(async () => {
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
  }, []);

  const signOutUser = useCallback(async () => {
    await signOut(auth);
  }, []);

  const openEnquiryModal = useCallback((payload?: Partial<EnquiryModalPayload>) => {
    setEnquiryModal({
      title: payload?.title ?? 'Enquire with Rupesh Jewellers',
      subtitle:
        payload?.subtitle ??
        'Share your preferences and our Malad West showroom team will get back to you.',
      enquiryType: payload?.enquiryType ?? 'general',
      interestedIn: payload?.interestedIn ?? 'Jewellery Enquiry',
      productId: payload?.productId,
      productName: payload?.productName,
    });
  }, []);

  const closeEnquiryModal = useCallback(() => {
    setEnquiryModal(null);
  }, []);

  return (
    <StoreContext.Provider
      value={{
        categories,
        products,
        banner,
        reviews,
        fromFirestore,
        loadingStorefront,
        refreshStorefront,
        user,
        authReady,
        isAdmin,
        signInWithGoogle,
        signOutUser,
        searchOpen,
        setSearchOpen,
        enquiryModal,
        openEnquiryModal,
        closeEnquiryModal,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
