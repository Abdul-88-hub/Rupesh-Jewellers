import { useCallback, useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  Database,
  LogIn,
  LogOut,
  Plus,
  RefreshCw,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import {
  DEFAULT_CATEGORIES,
  DEFAULT_HERO_BANNER,
  GENERATED_ASSETS,
} from '../data/storeInfo';
import { useStore } from '../context/StoreContext';
import {
  deleteEnquiry,
  deleteProduct,
  deleteReview,
  fetchAdminCmsData,
  saveBanner,
  saveCategory,
  saveProduct,
  saveReview,
  seedInitialCatalogueOnce,
  updateEnquiryStatus,
  type AdminCmsData,
} from '../lib/firestoreService';
import {
  FIELD_LIMITS,
  toSlug,
  type Banner,
  type Category,
  type EnquiryStatus,
  type Product,
} from '../types/jewellery';

type AdminTab = 'enquiries' | 'products' | 'categories' | 'banner' | 'reviews';

export function AdminPage() {
  const {
    user,
    authReady,
    isAdmin,
    signInWithGoogle,
    signOutUser,
    refreshStorefront,
  } = useStore();

  const [tab, setTab] = useState<AdminTab>('enquiries');
  const [cmsData, setCmsData] = useState<AdminCmsData | null>(null);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Product form state
  const [editingProductId, setEditingProductId] = useState<string | undefined>(undefined);
  const [prodName, setProdName] = useState('');
  const [prodSlug, setProdSlug] = useState('');
  const [prodCategorySlug, setProdCategorySlug] = useState('gold-jewellery');
  const [prodType, setProdType] = useState('Necklace');
  const [prodMetal, setProdMetal] = useState('Yellow Gold');
  const [prodStyle, setProdStyle] = useState('Traditional');
  const [prodOccasion, setProdOccasion] = useState('Wedding & Festive');
  const [prodDescription, setProdDescription] = useState('');
  const [prodImagesText, setProdImagesText] = useState<string>(GENERATED_ASSETS.yellowGold);
  const [prodVerifiedSpecs, setProdVerifiedSpecs] = useState('');
  const [prodSample, setProdSample] = useState(false);
  const [prodFeatured, setProdFeatured] = useState(true);
  const [prodPublished, setProdPublished] = useState(true);

  // Category form state
  const [catSlug, setCatSlug] = useState('');
  const [catName, setCatName] = useState('');
  const [catDesc, setCatDesc] = useState('');
  const [catImageUrl, setCatImageUrl] = useState('');
  const [catOrder, setCatOrder] = useState(1);
  const [catActive, setCatActive] = useState(true);

  // Banner form state
  const [bannerState, setBannerState] = useState<Banner>(DEFAULT_HERO_BANNER);

  // Review form state
  const [revAuthor, setRevAuthor] = useState('');
  const [revTheme, setRevTheme] = useState('Transparent Gold Rate Information');
  const [revQuote, setRevQuote] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revSource, setRevSource] = useState('Verified Google Review (Permission Granted)');
  const [revPublished, setRevPublished] = useState(true);

  const loadAdmin = useCallback(async () => {
    if (!isAdmin) return;
    setLoading(true);
    setErrorMsg(null);
    try {
      const data = await fetchAdminCmsData();
      setCmsData(data);
      if (data.banners[0]) {
        setBannerState(data.banners[0]);
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to load CMS data.');
    } finally {
      setLoading(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    if (authReady && isAdmin) {
      void loadAdmin();
    }
  }, [authReady, isAdmin, loadAdmin]);

  const showSuccess = (msg: string) => {
    setNotice(msg);
    setErrorMsg(null);
    window.setTimeout(() => setNotice(null), 4000);
  };

  const handleSeed = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      await seedInitialCatalogueOnce();
      await loadAdmin();
      await refreshStorefront();
      showSuccess('Initial showcase categories, sample designs, and hero banner saved to database.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Seeding failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveProduct = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const availableCats = cmsData?.categories.length ? cmsData.categories : DEFAULT_CATEGORIES;
    const matchedCat = availableCats.find((c) => c.slug === prodCategorySlug);
    const images = prodImagesText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    try {
      await saveProduct({
        id: editingProductId,
        slug: toSlug(prodSlug || prodName),
        name: prodName,
        categorySlug: prodCategorySlug,
        categoryName: matchedCat?.name || 'Gold Jewellery',
        jewelleryType: prodType,
        metalColour: prodMetal,
        designStyle: prodStyle,
        occasion: prodOccasion,
        description: prodDescription,
        images,
        verifiedSpecs: prodVerifiedSpecs,
        isSamplePreview: prodSample,
        featured: prodFeatured,
        published: prodPublished,
      });
      setEditingProductId(undefined);
      setProdName('');
      setProdSlug('');
      setProdDescription('');
      setProdVerifiedSpecs('');
      await loadAdmin();
      await refreshStorefront();
      showSuccess('Product saved and storefront updated.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to save product.');
    }
  };

  const populateProductForEdit = (p: Product) => {
    setEditingProductId(p.id);
    setProdName(p.name);
    setProdSlug(p.slug);
    setProdCategorySlug(p.categorySlug);
    setProdType(p.jewelleryType);
    setProdMetal(p.metalColour);
    setProdStyle(p.designStyle);
    setProdOccasion(p.occasion);
    setProdDescription(p.description);
    setProdImagesText(p.images.join('\n'));
    setProdVerifiedSpecs(p.verifiedSpecs);
    setProdSample(p.isSamplePreview);
    setProdFeatured(p.featured);
    setProdPublished(p.published);
  };

  const handleSaveCategory = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    try {
      const slug = toSlug(catSlug || catName);
      await saveCategory({
        id: slug,
        slug,
        name: catName,
        shortDescription: catDesc,
        imageUrl: catImageUrl,
        displayOrder: catOrder,
        active: catActive,
      });
      setCatSlug('');
      setCatName('');
      setCatDesc('');
      setCatImageUrl('');
      await loadAdmin();
      await refreshStorefront();
      showSuccess('Category updated.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to save category.');
    }
  };

  const populateCategoryForEdit = (c: Category) => {
    setCatSlug(c.slug);
    setCatName(c.name);
    setCatDesc(c.shortDescription);
    setCatImageUrl(c.imageUrl);
    setCatOrder(c.displayOrder);
    setCatActive(c.active);
  };

  const handleSaveBanner = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    try {
      await saveBanner(bannerState);
      await loadAdmin();
      await refreshStorefront();
      showSuccess('Homepage hero banner updated.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to save banner.');
    }
  };

  const handleSaveReview = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    try {
      await saveReview({
        authorName: revAuthor,
        theme: revTheme,
        quote: revQuote,
        rating: revRating,
        sourceLabel: revSource,
        isVerifiedPermission: true,
        published: revPublished,
      });
      setRevAuthor('');
      setRevQuote('');
      await loadAdmin();
      await refreshStorefront();
      showSuccess('Verified customer testimonial saved.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to save testimonial.');
    }
  };

  if (!authReady) {
    return (
      <div className="pt-28 pb-20 px-4 text-center bg-[#FBF8F2] min-h-[70vh]">
        <p className="text-sm text-[#77716A]">Checking showroom session...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="pt-28 pb-20 px-4 bg-[#FBF8F2] min-h-[75vh] flex items-center justify-center">
        <div className="max-w-md w-full border border-[#C5A46D]/35 bg-white p-8 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#A9854F]">
            Rupesh Jewellers
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold text-[#4A1827]">
            Showroom Content &amp; Enquiry Manager
          </h1>
          <p className="mt-3 text-sm text-[#77716A] leading-relaxed">
            Sign in with your authorised Google account to manage jewellery
            categories, product designs, homepage banners, verified testimonials,
            and customer enquiries.
          </p>
          <button
            type="button"
            onClick={() => void signInWithGoogle()}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 bg-[#4A1827] hover:bg-[#35121F] text-[#FBF8F2] py-3.5 px-6 text-xs font-medium uppercase tracking-widest transition-colors"
          >
            <LogIn className="h-4 w-4 text-[#E4D2AA]" />
            <span>Sign In with Google</span>
          </button>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="pt-28 pb-20 px-4 bg-[#FBF8F2] min-h-[75vh] flex items-center justify-center">
        <div className="max-w-md w-full border border-[#C5A46D]/35 bg-white p-8 text-center">
          <ShieldAlert className="mx-auto h-10 w-10 text-[#4A1827]" />
          <h1 className="mt-3 font-serif text-3xl font-semibold text-[#4A1827]">
            Admin Access Required
          </h1>
          <p className="mt-2 text-sm text-[#77716A]">
            Signed in as <span className="font-medium text-[#282421]">{user.email}</span>.
            This account is not authorised to edit showroom catalogue records.
          </p>
          <button
            type="button"
            onClick={() => void signOutUser()}
            className="mt-6 inline-flex items-center gap-2 border border-[#C5A46D] px-5 py-2.5 text-xs font-medium uppercase tracking-widest text-[#282421] hover:bg-[#F3EDE4]"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 md:pt-24 pb-20 bg-[#FBF8F2] min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#C5A46D]/25 pb-6">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#A9854F]">
              Showroom CMS · {user.email}
            </p>
            <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#4A1827]">
              Rupesh Jewellers Management
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {cmsData && !cmsData.seeded && (
              <button
                type="button"
                onClick={() => void handleSeed()}
                disabled={loading}
                className="inline-flex items-center gap-2 bg-[#C5A46D] hover:bg-[#A9854F] text-[#282421] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                <Database className="h-3.5 w-3.5" />
                <span>Load Initial Catalogue into Database</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => void loadAdmin()}
              disabled={loading}
              className="inline-flex items-center gap-1.5 border border-[#C5A46D]/50 bg-white px-4 py-2.5 text-xs font-medium text-[#282421] hover:bg-[#F3EDE4]"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              onClick={() => void signOutUser()}
              className="inline-flex items-center gap-1.5 border border-[#C5A46D]/50 bg-white px-4 py-2.5 text-xs font-medium text-[#282421] hover:bg-[#F3EDE4]"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {notice && (
          <div className="mt-4 flex items-center gap-2 border border-[#C5A46D] bg-white px-4 py-3 text-xs font-medium text-[#4A1827]">
            <Check className="h-4 w-4 text-[#A9854F]" />
            <span>{notice}</span>
          </div>
        )}
        {errorMsg && (
          <div className="mt-4 border border-[#4A1827]/40 bg-[#4A1827]/10 px-4 py-3 text-xs text-[#4A1827]">
            {errorMsg}
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="mt-6 flex flex-wrap gap-2 border-b border-[#C5A46D]/25 pb-4">
          {(
            [
              ['enquiries', `Customer Enquiries (${cmsData?.enquiries.length ?? 0})`],
              ['products', `Products (${cmsData?.products.length ?? 0})`],
              ['categories', `Categories (${cmsData?.categories.length ?? 0})`],
              ['banner', 'Homepage Banner'],
              ['reviews', `Testimonials (${cmsData?.reviews.length ?? 0})`],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`px-4 py-2 text-xs font-medium uppercase tracking-wider transition-colors whitespace-nowrap ${
                tab === key
                  ? 'bg-[#4A1827] text-[#FBF8F2]'
                  : 'bg-white border border-[#C5A46D]/30 text-[#282421] hover:bg-[#F3EDE4]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* TAB 1: ENQUIRIES */}
        {tab === 'enquiries' && (
          <div className="mt-8 space-y-4">
            {!cmsData?.enquiries.length ? (
              <div className="border border-[#C5A46D]/30 bg-white p-8 text-center text-sm text-[#77716A]">
                No customer enquiries received yet. Enquiries submitted from the
                website will appear here immediately.
              </div>
            ) : (
              cmsData.enquiries.map((enq) => (
                <div
                  key={enq.id}
                  className="border border-[#C5A46D]/30 bg-white p-5 sm:p-6 flex flex-col md:flex-row md:items-start justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#A9854F] uppercase tracking-wider font-medium">
                      <span>{enq.enquiryType}</span>
                      <span>·</span>
                      <span>Status: {enq.status}</span>
                    </div>
                    <h3 className="font-serif text-2xl font-semibold text-[#282421]">
                      {enq.fullName}
                    </h3>
                    <p className="text-sm font-medium text-[#4A1827] tabular-nums">
                      {enq.phone} · Interested in: {enq.interestedIn}
                    </p>
                    <p className="text-sm text-[#77716A] leading-relaxed">
                      {enq.message}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <select
                      aria-label={`Update status for ${enq.fullName}`}
                      value={enq.status}
                      onChange={async (e) => {
                        await updateEnquiryStatus(
                          enq.id,
                          e.target.value as EnquiryStatus
                        );
                        await loadAdmin();
                        showSuccess('Enquiry status updated.');
                      }}
                      className="border border-[#C5A46D]/50 bg-[#FBF8F2] px-3 py-2 text-xs text-[#282421]"
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="resolved">Resolved</option>
                    </select>
                    <button
                      type="button"
                      onClick={async () => {
                        await deleteEnquiry(enq.id);
                        await loadAdmin();
                        showSuccess('Enquiry removed.');
                      }}
                      aria-label="Delete enquiry"
                      className="inline-flex h-9 w-9 items-center justify-center border border-[#C5A46D]/40 text-[#4A1827] hover:bg-[#F3EDE4]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* TAB 2: PRODUCTS */}
        {tab === 'products' && (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={handleSaveProduct}
              className="lg:col-span-5 border border-[#C5A46D]/30 bg-white p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-2xl font-semibold text-[#4A1827]">
                  {editingProductId ? 'Edit Jewellery Design' : 'Add Jewellery Design'}
                </h2>
                {editingProductId && (
                  <button
                    type="button"
                    onClick={() => setEditingProductId(undefined)}
                    className="text-xs text-[#77716A] hover:underline"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <input
                type="text"
                required
                maxLength={FIELD_LIMITS.nameMax}
                value={prodName}
                onChange={(e) => setProdName(e.target.value)}
                placeholder="Product Name (e.g., Classic Gold Solitaire Ring)"
                className="w-full border border-[#C5A46D]/45 bg-[#FBF8F2] px-3 py-2 text-sm"
              />

              <input
                type="text"
                value={prodSlug}
                onChange={(e) => setProdSlug(e.target.value)}
                placeholder="URL Slug (auto-generated if blank)"
                className="w-full border border-[#C5A46D]/45 bg-[#FBF8F2] px-3 py-2 text-sm"
              />

              <div className="grid grid-cols-2 gap-3">
                <select
                  value={prodCategorySlug}
                  onChange={(e) => setProdCategorySlug(e.target.value)}
                  className="border border-[#C5A46D]/45 bg-[#FBF8F2] px-3 py-2 text-xs"
                >
                  {(cmsData?.categories.length
                    ? cmsData.categories
                    : DEFAULT_CATEGORIES
                  ).map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  required
                  value={prodMetal}
                  onChange={(e) => setProdMetal(e.target.value)}
                  placeholder="Metal (Yellow Gold / Rose Gold / Silver)"
                  className="border border-[#C5A46D]/45 bg-[#FBF8F2] px-3 py-2 text-xs"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <input
                  type="text"
                  required
                  value={prodType}
                  onChange={(e) => setProdType(e.target.value)}
                  placeholder="Type (Ring)"
                  className="border border-[#C5A46D]/45 bg-[#FBF8F2] px-2.5 py-2 text-xs"
                />
                <input
                  type="text"
                  required
                  value={prodStyle}
                  onChange={(e) => setProdStyle(e.target.value)}
                  placeholder="Style"
                  className="border border-[#C5A46D]/45 bg-[#FBF8F2] px-2.5 py-2 text-xs"
                />
                <input
                  type="text"
                  required
                  value={prodOccasion}
                  onChange={(e) => setProdOccasion(e.target.value)}
                  placeholder="Occasion"
                  className="border border-[#C5A46D]/45 bg-[#FBF8F2] px-2.5 py-2 text-xs"
                />
              </div>

              <textarea
                rows={3}
                required
                maxLength={FIELD_LIMITS.descriptionMax}
                value={prodDescription}
                onChange={(e) => setProdDescription(e.target.value)}
                placeholder="Product description..."
                className="w-full border border-[#C5A46D]/45 bg-[#FBF8F2] px-3 py-2 text-sm"
              />

              <div>
                <label className="block text-xs font-medium text-[#77716A] mb-1">
                  Image URLs (one per line)
                </label>
                <textarea
                  rows={2}
                  required
                  value={prodImagesText}
                  onChange={(e) => setProdImagesText(e.target.value)}
                  className="w-full border border-[#C5A46D]/45 bg-[#FBF8F2] px-3 py-2 text-xs"
                />
              </div>

              <input
                type="text"
                maxLength={FIELD_LIMITS.verifiedSpecsMax}
                value={prodVerifiedSpecs}
                onChange={(e) => setProdVerifiedSpecs(e.target.value)}
                placeholder="Verified store specifications (optional)"
                className="w-full border border-[#C5A46D]/45 bg-[#FBF8F2] px-3 py-2 text-xs"
              />

              <div className="flex flex-wrap gap-4 text-xs text-[#282421]">
                <label className="inline-flex items-center gap-1.5">
                  <input
                    type="checkbox"
                    checked={prodPublished}
                    onChange={(e) => setProdPublished(e.target.checked)}
                  />
                  <span>Published</span>
                </label>
                <label className="inline-flex items-center gap-1.5">
                  <input
                    type="checkbox"
                    checked={prodFeatured}
                    onChange={(e) => setProdFeatured(e.target.checked)}
                  />
                  <span>Featured</span>
                </label>
                <label className="inline-flex items-center gap-1.5">
                  <input
                    type="checkbox"
                    checked={prodSample}
                    onChange={(e) => setProdSample(e.target.checked)}
                  />
                  <span>Sample Preview Label</span>
                </label>
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 bg-[#4A1827] hover:bg-[#35121F] text-[#FBF8F2] py-3 text-xs font-medium uppercase tracking-widest"
              >
                <Plus className="h-4 w-4" />
                <span>{editingProductId ? 'Update Product' : 'Save New Product'}</span>
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {!cmsData?.products.length ? (
                <div className="border border-[#C5A46D]/30 bg-white p-8 text-center text-sm text-[#77716A]">
                  No database products yet. Click &ldquo;Load Initial Catalogue into
                  Database&rdquo; above or add your first real product on the left.
                </div>
              ) : (
                cmsData.products.map((p) => (
                  <div
                    key={p.id}
                    className="border border-[#C5A46D]/30 bg-white p-4 flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <p className="text-[11px] uppercase tracking-wider text-[#A9854F]">
                        {p.categoryName} · {p.metalColour} ·{' '}
                        {p.published ? 'Published' : 'Draft'}
                        {p.isSamplePreview ? ' · Sample Preview' : ''}
                      </p>
                      <h3 className="font-serif text-xl font-semibold text-[#282421] truncate">
                        {p.name}
                      </h3>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => populateProductForEdit(p)}
                        className="border border-[#C5A46D]/50 px-3 py-1.5 text-xs hover:bg-[#F3EDE4]"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await deleteProduct(p.id);
                          await loadAdmin();
                          await refreshStorefront();
                          showSuccess('Product deleted.');
                        }}
                        aria-label={`Delete ${p.name}`}
                        className="border border-[#C5A46D]/40 p-2 text-[#4A1827] hover:bg-[#F3EDE4]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 3: CATEGORIES */}
        {tab === 'categories' && (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={handleSaveCategory}
              className="lg:col-span-5 border border-[#C5A46D]/30 bg-white p-6 space-y-4"
            >
              <h2 className="font-serif text-2xl font-semibold text-[#4A1827]">
                Create or Update Category
              </h2>
              <input
                type="text"
                required
                value={catName}
                onChange={(e) => setCatName(e.target.value)}
                placeholder="Category Name"
                className="w-full border border-[#C5A46D]/45 bg-[#FBF8F2] px-3 py-2 text-sm"
              />
              <input
                type="text"
                value={catSlug}
                onChange={(e) => setCatSlug(e.target.value)}
                placeholder="Slug (e.g., gold-jewellery)"
                className="w-full border border-[#C5A46D]/45 bg-[#FBF8F2] px-3 py-2 text-sm"
              />
              <textarea
                rows={2}
                required
                value={catDesc}
                onChange={(e) => setCatDesc(e.target.value)}
                placeholder="Short category description..."
                className="w-full border border-[#C5A46D]/45 bg-[#FBF8F2] px-3 py-2 text-sm"
              />
              <input
                type="text"
                value={catImageUrl}
                onChange={(e) => setCatImageUrl(e.target.value)}
                placeholder="Image URL or path (optional)"
                className="w-full border border-[#C5A46D]/45 bg-[#FBF8F2] px-3 py-2 text-xs"
              />
              <div className="flex items-center gap-4">
                <label className="text-xs">
                  Order:
                  <input
                    type="number"
                    min={1}
                    max={99}
                    value={catOrder}
                    onChange={(e) => setCatOrder(Number(e.target.value))}
                    className="ml-2 w-16 border border-[#C5A46D]/45 bg-[#FBF8F2] px-2 py-1"
                  />
                </label>
                <label className="inline-flex items-center gap-1.5 text-xs">
                  <input
                    type="checkbox"
                    checked={catActive}
                    onChange={(e) => setCatActive(e.target.checked)}
                  />
                  <span>Active</span>
                </label>
              </div>
              <button
                type="submit"
                className="w-full bg-[#4A1827] hover:bg-[#35121F] text-[#FBF8F2] py-3 text-xs font-medium uppercase tracking-widest"
              >
                Save Category
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {(cmsData?.categories || []).map((c) => (
                <div
                  key={c.id}
                  className="border border-[#C5A46D]/30 bg-white p-4 flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#A9854F]">
                      Order {c.displayOrder} · {c.active ? 'Active' : 'Hidden'}
                    </p>
                    <h3 className="font-serif text-xl font-semibold text-[#282421]">
                      {c.name}
                    </h3>
                    <p className="text-xs text-[#77716A]">{c.shortDescription}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => populateCategoryForEdit(c)}
                    className="border border-[#C5A46D]/50 px-3 py-1.5 text-xs hover:bg-[#F3EDE4] shrink-0"
                  >
                    Edit
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: BANNER */}
        {tab === 'banner' && (
          <form
            onSubmit={handleSaveBanner}
            className="mt-8 max-w-2xl border border-[#C5A46D]/30 bg-white p-6 sm:p-8 space-y-4"
          >
            <h2 className="font-serif text-2xl font-semibold text-[#4A1827]">
              Homepage Hero Banner
            </h2>
            <div>
              <label className="block text-xs font-medium uppercase tracking-wider text-[#282421]">
                Headline
              </label>
              <input
                type="text"
                required
                maxLength={FIELD_LIMITS.bannerHeadlineMax}
                value={bannerState.headline}
                onChange={(e) =>
                  setBannerState((s) => ({ ...s, headline: e.target.value }))
                }
                className="mt-1 w-full border border-[#C5A46D]/45 bg-[#FBF8F2] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium uppercase tracking-wider text-[#282421]">
                Supporting Text
              </label>
              <textarea
                rows={3}
                required
                maxLength={FIELD_LIMITS.bannerSubheadlineMax}
                value={bannerState.subheadline}
                onChange={(e) =>
                  setBannerState((s) => ({ ...s, subheadline: e.target.value }))
                }
                className="mt-1 w-full border border-[#C5A46D]/45 bg-[#FBF8F2] px-3 py-2 text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                required
                value={bannerState.primaryCtaLabel}
                onChange={(e) =>
                  setBannerState((s) => ({ ...s, primaryCtaLabel: e.target.value }))
                }
                placeholder="Primary CTA"
                className="border border-[#C5A46D]/45 bg-[#FBF8F2] px-3 py-2 text-sm"
              />
              <input
                type="text"
                required
                value={bannerState.secondaryCtaLabel}
                onChange={(e) =>
                  setBannerState((s) => ({ ...s, secondaryCtaLabel: e.target.value }))
                }
                placeholder="Secondary CTA"
                className="border border-[#C5A46D]/45 bg-[#FBF8F2] px-3 py-2 text-sm"
              />
            </div>
            <input
              type="text"
              required
              value={bannerState.imageUrl}
              onChange={(e) =>
                setBannerState((s) => ({ ...s, imageUrl: e.target.value }))
              }
              placeholder="Hero Image URL"
              className="w-full border border-[#C5A46D]/45 bg-[#FBF8F2] px-3 py-2 text-xs"
            />
            <button
              type="submit"
              className="bg-[#4A1827] hover:bg-[#35121F] text-[#FBF8F2] px-6 py-3 text-xs font-medium uppercase tracking-widest"
            >
              Update Homepage Banner
            </button>
          </form>
        )}

        {/* TAB 5: VERIFIED REVIEWS */}
        {tab === 'reviews' && (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={handleSaveReview}
              className="lg:col-span-5 border border-[#C5A46D]/30 bg-white p-6 space-y-4"
            >
              <h2 className="font-serif text-2xl font-semibold text-[#4A1827]">
                Publish Verified Testimonial
              </h2>
              <p className="text-xs text-[#77716A]">
                Only publish actual customer review text and names with customer
                permission or verified Google attribution.
              </p>
              <input
                type="text"
                required
                value={revAuthor}
                onChange={(e) => setRevAuthor(e.target.value)}
                placeholder="Customer Name"
                className="w-full border border-[#C5A46D]/45 bg-[#FBF8F2] px-3 py-2 text-sm"
              />
              <input
                type="text"
                required
                value={revTheme}
                onChange={(e) => setRevTheme(e.target.value)}
                placeholder="Review Theme"
                className="w-full border border-[#C5A46D]/45 bg-[#FBF8F2] px-3 py-2 text-sm"
              />
              <textarea
                rows={3}
                required
                maxLength={FIELD_LIMITS.quoteMax}
                value={revQuote}
                onChange={(e) => setRevQuote(e.target.value)}
                placeholder="Verified review quote..."
                className="w-full border border-[#C5A46D]/45 bg-[#FBF8F2] px-3 py-2 text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="number"
                  min={1}
                  max={5}
                  value={revRating}
                  onChange={(e) => setRevRating(Number(e.target.value))}
                  className="border border-[#C5A46D]/45 bg-[#FBF8F2] px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  required
                  value={revSource}
                  onChange={(e) => setRevSource(e.target.value)}
                  placeholder="Source Label"
                  className="border border-[#C5A46D]/45 bg-[#FBF8F2] px-3 py-2 text-xs"
                />
              </div>
              <label className="inline-flex items-center gap-1.5 text-xs">
                <input
                  type="checkbox"
                  checked={revPublished}
                  onChange={(e) => setRevPublished(e.target.checked)}
                />
                <span>Publish on Storefront</span>
              </label>
              <button
                type="submit"
                className="w-full bg-[#4A1827] hover:bg-[#35121F] text-[#FBF8F2] py-3 text-xs font-medium uppercase tracking-widest"
              >
                Save Testimonial
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {(cmsData?.reviews || []).map((r) => (
                <div
                  key={r.id}
                  className="border border-[#C5A46D]/30 bg-white p-5 flex items-start justify-between gap-4"
                >
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#A9854F]">
                      {r.theme} · {r.rating}/5
                    </p>
                    <p className="mt-1 font-serif text-xl text-[#282421]">
                      &ldquo;{r.quote}&rdquo;
                    </p>
                    <p className="mt-2 text-xs text-[#77716A]">
                      {r.authorName} · {r.sourceLabel}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      await deleteReview(r.id);
                      await loadAdmin();
                      await refreshStorefront();
                      showSuccess('Testimonial deleted.');
                    }}
                    aria-label="Delete review"
                    className="border border-[#C5A46D]/40 p-2 text-[#4A1827] hover:bg-[#F3EDE4]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
