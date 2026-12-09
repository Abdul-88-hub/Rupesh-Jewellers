import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Clock, Search, X } from 'lucide-react';
import { SUGGESTED_SEARCHES } from '../data/storeInfo';
import { useStore } from '../context/StoreContext';
import { useRouter } from '../lib/router';
import { JewelleryImage } from './JewelleryImage';

const RECENT_KEY = 'rupesh_recent_searches';

export function SearchOverlay() {
  const { searchOpen, setSearchOpen, products, categories, openEnquiryModal } =
    useStore();
  const { navigate } = useRouter();
  const [queryText, setQueryText] = useState('');
  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(RECENT_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === 'Escape' && searchOpen) {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [searchOpen, setSearchOpen]);

  useEffect(() => {
    if (searchOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [searchOpen]);

  const recordSearch = (term: string) => {
    const clean = term.trim();
    if (!clean) return;
    const next = [clean, ...recentSearches.filter((t) => t !== clean)].slice(0, 5);
    setRecentSearches(next);
    try {
      localStorage.setItem(RECENT_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage failures
    }
  };

  const results = useMemo(() => {
    const q = queryText.trim().toLowerCase();
    if (!q) return { products: [], categories: [] };

    return {
      products: products.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q) ||
          p.jewelleryType.toLowerCase().includes(q) ||
          p.metalColour.toLowerCase().includes(q) ||
          p.designStyle.toLowerCase().includes(q) ||
          p.occasion.toLowerCase().includes(q)
      ),
      categories: categories.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.shortDescription.toLowerCase().includes(q)
      ),
    };
  }, [queryText, products, categories]);

  if (!searchOpen) return null;

  const hasQuery = queryText.trim().length > 0;
  const noMatches =
    hasQuery && results.products.length === 0 && results.categories.length === 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#282421]/60 backdrop-blur-md p-4 sm:p-6 md:pt-16"
      role="dialog"
      aria-modal="true"
      aria-label="Search Jewellery Catalogue"
    >
      <div className="relative w-full max-w-3xl bg-[#FBF8F2]/96 backdrop-blur-xl border border-[#C5A46D]/35 shadow-2xl overflow-hidden">
        {/* Search Input Header */}
        <div className="flex items-center gap-3 border-b border-[#C5A46D]/25 px-5 py-4">
          <Search className="h-5 w-5 text-[#A9854F] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={queryText}
            onChange={(e) => setQueryText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && queryText.trim()) {
                recordSearch(queryText);
              }
            }}
            placeholder="Search by jewellery name, category, metal (Gold, Rose Gold, Silver)..."
            className="w-full bg-transparent text-sm sm:text-base text-[#282421] placeholder:text-[#77716A] focus:outline-none"
          />
          {queryText && (
            <button
              type="button"
              onClick={() => setQueryText('')}
              className="text-xs text-[#77716A] hover:text-[#282421] px-2 py-1"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#282421] hover:bg-[#F3EDE4] transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="max-h-[70vh] overflow-y-auto p-5 sm:p-6">
          {!hasQuery ? (
            <div className="space-y-6">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#77716A]">
                  Suggested Searches
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {SUGGESTED_SEARCHES.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => {
                        setQueryText(term);
                        recordSearch(term);
                      }}
                      className="border border-[#C5A46D]/40 bg-white px-3.5 py-2 text-xs font-medium text-[#282421] hover:border-[#4A1827] hover:bg-[#F3EDE4] transition-colors"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>

              {recentSearches.length > 0 && (
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#77716A]">
                    Recent Searches
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {recentSearches.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => setQueryText(term)}
                        className="inline-flex items-center gap-1.5 border border-[#C5A46D]/25 bg-[#F3EDE4] px-3 py-1.5 text-xs text-[#282421] hover:border-[#C5A46D] transition-colors"
                      >
                        <Clock className="h-3.5 w-3.5 text-[#A9854F]" />
                        <span>{term}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : noMatches ? (
            <div className="py-10 text-center">
              <p className="font-serif text-2xl text-[#282421]">
                No matching designs found for &ldquo;{queryText}&rdquo;
              </p>
              <p className="mt-2 mx-auto max-w-md text-sm text-[#77716A]">
                Our showroom carries additional designs and creates custom pieces
                tailored to your preferences. Contact us directly to discuss what you
                are looking for.
              </p>
              <button
                type="button"
                onClick={() => {
                  const captured = queryText;
                  setSearchOpen(false);
                  openEnquiryModal({
                    title: 'Enquire About a Design',
                    interestedIn: captured,
                    enquiryType: 'custom',
                  });
                }}
                className="mt-5 inline-flex items-center gap-2 bg-[#4A1827] px-6 py-3 text-xs font-medium uppercase tracking-widest text-[#FBF8F2] hover:bg-[#35121F] transition-colors"
              >
                <span>Enquire with Our Store</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {results.categories.length > 0 && (
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#77716A]">
                    Collections
                  </p>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {results.categories.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => {
                          recordSearch(queryText);
                          setSearchOpen(false);
                          navigate(`/collections/${cat.slug}`);
                        }}
                        className="flex items-center justify-between border border-[#C5A46D]/25 bg-white px-4 py-3 text-left hover:border-[#4A1827] transition-colors"
                      >
                        <div>
                          <p className="font-serif text-lg font-medium text-[#282421]">
                            {cat.name}
                          </p>
                          <p className="text-xs text-[#77716A] line-clamp-1">
                            {cat.shortDescription}
                          </p>
                        </div>
                        <ArrowRight className="h-4 w-4 text-[#A9854F] shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.products.length > 0 && (
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#77716A]">
                    Jewellery Designs
                  </p>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {results.products.map((prod) => (
                      <button
                        key={prod.id}
                        type="button"
                        onClick={() => {
                          recordSearch(queryText);
                          setSearchOpen(false);
                          navigate(`/product/${prod.slug}`);
                        }}
                        className="flex items-center gap-3.5 border border-[#C5A46D]/25 bg-white p-2.5 text-left hover:border-[#4A1827] transition-colors"
                      >
                        <JewelleryImage
                          src={prod.images[0]}
                          alt={prod.name}
                          className="h-16 w-16 shrink-0"
                          motifLabel={prod.jewelleryType}
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-[11px] uppercase tracking-wider text-[#77716A]">
                            {prod.categoryName} · {prod.metalColour}
                          </p>
                          <p className="truncate font-serif text-lg font-medium text-[#282421]">
                            {prod.name}
                          </p>
                          <p className="text-[11px] text-[#A9854F]">
                            {prod.isSamplePreview ? 'Sample Preview' : 'Store Showcase'}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
