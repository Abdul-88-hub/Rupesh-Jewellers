import { useMemo, useState } from 'react';
import { ArrowRight, RotateCcw, Search } from 'lucide-react';
import { GENERATED_ASSETS, STORE_INFO } from '../data/storeInfo';
import { useStore } from '../context/StoreContext';
import { Link } from '../lib/router';
import { JewelleryImage } from '../components/JewelleryImage';
import { ProductCard } from '../components/ProductCard';

interface CollectionPageProps {
  slug?: string;
}

export function CollectionPage({ slug }: CollectionPageProps) {
  const { categories, products, openEnquiryModal } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [metalFilter, setMetalFilter] = useState('All');
  const [styleFilter, setStyleFilter] = useState('All');
  const [occasionFilter, setOccasionFilter] = useState('All');

  const activeCategory = useMemo(
    () => (slug ? categories.find((c) => c.slug === slug) : undefined),
    [categories, slug]
  );

  const categoryProducts = useMemo(() => {
    if (!slug) return products;
    return products.filter((p) => p.categorySlug === slug);
  }, [products, slug]);

  const filterOptions = useMemo(() => {
    const types = Array.from(new Set(categoryProducts.map((p) => p.jewelleryType))).filter(Boolean);
    const metals = Array.from(new Set(categoryProducts.map((p) => p.metalColour))).filter(Boolean);
    const styles = Array.from(new Set(categoryProducts.map((p) => p.designStyle))).filter(Boolean);
    const occasions = Array.from(new Set(categoryProducts.map((p) => p.occasion))).filter(Boolean);
    return { types, metals, styles, occasions };
  }, [categoryProducts]);

  const filteredProducts = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return categoryProducts.filter((p) => {
      if (typeFilter !== 'All' && p.jewelleryType !== typeFilter) return false;
      if (metalFilter !== 'All' && p.metalColour !== metalFilter) return false;
      if (styleFilter !== 'All' && p.designStyle !== styleFilter) return false;
      if (occasionFilter !== 'All' && p.occasion !== occasionFilter) return false;
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.description.toLowerCase().includes(q) &&
        !p.metalColour.toLowerCase().includes(q) &&
        !p.designStyle.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [categoryProducts, searchTerm, typeFilter, metalFilter, styleFilter, occasionFilter]);

  const relatedCategories = useMemo(
    () => categories.filter((c) => c.slug !== slug).slice(0, 4),
    [categories, slug]
  );

  const resetFilters = () => {
    setSearchTerm('');
    setTypeFilter('All');
    setMetalFilter('All');
    setStyleFilter('All');
    setOccasionFilter('All');
  };

  const heroImage = activeCategory?.imageUrl || GENERATED_ASSETS.hero;
  const pageTitle = activeCategory?.name || 'All Jewellery Collections';
  const pageDesc =
    activeCategory?.shortDescription ||
    'Explore Yellow Gold, Rose Gold, Silver jewellery, Engagement Rings, and Custom Designs at Rupesh Jewellers in Malad West.';

  return (
    <div className="pt-16 md:pt-20 bg-[#FBF8F2]">
      {/* Category Hero Banner */}
      <section className="relative bg-[#35121F] text-[#FBF8F2] overflow-hidden">
        <div className="absolute inset-0 opacity-35">
          <JewelleryImage
            src={heroImage}
            alt={pageTitle}
            className="h-full w-full"
            imgClassName="h-full w-full object-cover"
            variant="burgundy"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#35121F] via-[#35121F]/85 to-[#35121F]/65" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="flex items-center gap-2 text-xs text-[#E4D2AA]">
            <Link to="/" className="hover:underline">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link to="/collections" className="hover:underline">
              Collections
            </Link>
            {activeCategory && (
              <>
                <span aria-hidden="true">/</span>
                <span>{activeCategory.name}</span>
              </>
            )}
          </div>
          <h1 className="mt-4 font-serif text-4xl sm:text-5xl font-semibold text-[#FBF8F2]">
            {pageTitle}
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#FBF8F2]/85 leading-relaxed">
            {pageDesc}
          </p>
        </div>
      </section>

      {/* Category Switcher Tabs */}
      <section className="bg-white border-b border-[#C5A46D]/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3 overflow-x-auto">
          <div className="flex items-center gap-2">
            <Link
              to="/collections"
              onClick={resetFilters}
              className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                !slug
                  ? 'bg-[#4A1827] text-[#FBF8F2]'
                  : 'text-[#282421] hover:bg-[#F3EDE4]'
              }`}
            >
              All Collections
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/collections/${cat.slug}`}
                onClick={resetFilters}
                className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  slug === cat.slug
                    ? 'bg-[#4A1827] text-[#FBF8F2]'
                    : 'text-[#282421] hover:bg-[#F3EDE4]'
                }`}
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Filters & Product Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {categoryProducts.length > 0 && (
          <div className="mb-8 border border-[#C5A46D]/30 bg-white p-4 sm:p-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <div className="relative lg:col-span-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#A9854F]" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Filter by keyword..."
                  className="w-full border border-[#C5A46D]/40 bg-[#FBF8F2] pl-9 pr-3 py-2 text-xs text-[#282421] focus:border-[#4A1827] focus:outline-none"
                />
              </div>

              {filterOptions.types.length > 1 && (
                <select
                  aria-label="Filter by Jewellery Type"
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="border border-[#C5A46D]/40 bg-[#FBF8F2] px-3 py-2 text-xs text-[#282421] focus:border-[#4A1827] focus:outline-none"
                >
                  <option value="All">Jewellery Type: All</option>
                  {filterOptions.types.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              )}

              {filterOptions.metals.length > 1 && (
                <select
                  aria-label="Filter by Metal Colour"
                  value={metalFilter}
                  onChange={(e) => setMetalFilter(e.target.value)}
                  className="border border-[#C5A46D]/40 bg-[#FBF8F2] px-3 py-2 text-xs text-[#282421] focus:border-[#4A1827] focus:outline-none"
                >
                  <option value="All">Metal Colour: All</option>
                  {filterOptions.metals.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              )}

              {filterOptions.styles.length > 1 && (
                <select
                  aria-label="Filter by Design Style"
                  value={styleFilter}
                  onChange={(e) => setStyleFilter(e.target.value)}
                  className="border border-[#C5A46D]/40 bg-[#FBF8F2] px-3 py-2 text-xs text-[#282421] focus:border-[#4A1827] focus:outline-none"
                >
                  <option value="All">Design Style: All</option>
                  {filterOptions.styles.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              )}

              {filterOptions.occasions.length > 1 && (
                <select
                  aria-label="Filter by Occasion"
                  value={occasionFilter}
                  onChange={(e) => setOccasionFilter(e.target.value)}
                  className="border border-[#C5A46D]/40 bg-[#FBF8F2] px-3 py-2 text-xs text-[#282421] focus:border-[#4A1827] focus:outline-none"
                >
                  <option value="All">Occasion: All</option>
                  {filterOptions.occasions.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              )}
            </div>

            <div className="mt-3 flex items-center justify-between text-xs text-[#77716A]">
              <span className="tabular-nums">
                Showing {filteredProducts.length} of {categoryProducts.length} designs
              </span>
              {(searchTerm ||
                typeFilter !== 'All' ||
                metalFilter !== 'All' ||
                styleFilter !== 'All' ||
                occasionFilter !== 'All') && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 text-[#4A1827] hover:underline"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Reset Filters</span>
                </button>
              )}
            </div>
          </div>
        )}

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="border border-[#C5A46D]/30 bg-white p-10 text-center">
            <h2 className="font-serif text-3xl font-semibold text-[#4A1827]">
              Explore {pageTitle} In-Store or via Enquiry
            </h2>
            <p className="mt-3 mx-auto max-w-lg text-sm text-[#77716A] leading-relaxed">
              We showcase selected designs online and carry additional curated pieces
              at our Vijaykar Wadi, Malad West showroom. Contact us directly to
              request photos, discuss gold rates, or customise a piece.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() =>
                  openEnquiryModal({
                    title: `Enquire About ${pageTitle}`,
                    interestedIn: pageTitle,
                    enquiryType: 'general',
                  })
                }
                className="bg-[#4A1827] hover:bg-[#35121F] text-[#FBF8F2] px-6 py-3 text-xs font-medium uppercase tracking-widest transition-colors"
              >
                Enquire About This Collection
              </button>
              <a
                href={STORE_INFO.phoneHref}
                className="border border-[#C5A46D] px-6 py-3 text-xs font-medium uppercase tracking-widest text-[#282421] hover:bg-[#F3EDE4] transition-colors tabular-nums"
              >
                Call {STORE_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        )}

        {/* Related Collections */}
        <div className="mt-16 border-t border-[#C5A46D]/25 pt-12">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#4A1827]">
            Related Collections
          </h2>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {relatedCategories.map((cat) => (
              <Link
                key={cat.id}
                to={`/collections/${cat.slug}`}
                className="group border border-[#C5A46D]/25 bg-white p-5 hover:border-[#4A1827] transition-colors"
              >
                <h3 className="font-serif text-xl font-semibold text-[#282421] group-hover:text-[#4A1827]">
                  {cat.name}
                </h3>
                <p className="mt-1.5 text-xs text-[#77716A] line-clamp-2">
                  {cat.shortDescription}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-widest text-[#4A1827]">
                  <span>Explore</span>
                  <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
