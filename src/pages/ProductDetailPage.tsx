import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, MapPin, Phone, ZoomIn, ZoomOut } from 'lucide-react';
import { STORE_INFO } from '../data/storeInfo';
import { useStore } from '../context/StoreContext';
import { Link } from '../lib/router';
import { JewelleryImage } from '../components/JewelleryImage';
import { ProductCard } from '../components/ProductCard';

interface ProductDetailPageProps {
  slug: string;
}

export function ProductDetailPage({ slug }: ProductDetailPageProps) {
  const { products, openEnquiryModal } = useStore();
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  const product = useMemo(
    () => products.find((p) => p.slug === slug || p.id === slug),
    [products, slug]
  );

  useEffect(() => {
    setSelectedImageIdx(0);
    setZoomed(false);
  }, [slug]);

  if (!product) {
    return (
      <div className="pt-28 pb-20 px-4 text-center bg-[#FBF8F2]">
        <h1 className="font-serif text-4xl font-semibold text-[#4A1827]">
          Design Not Found
        </h1>
        <p className="mt-3 text-sm text-[#77716A]">
          This jewellery design may have been updated in our showroom catalogue.
        </p>
        <Link
          to="/collections"
          className="mt-6 inline-flex items-center gap-2 bg-[#4A1827] px-6 py-3 text-xs font-medium uppercase tracking-widest text-[#FBF8F2]"
        >
          <span>Browse Collections</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  const activeImage = product.images[selectedImageIdx] || product.images[0];
  const related = products
    .filter((p) => p.id !== product.id)
    .sort((a, b) =>
      a.categorySlug === product.categorySlug
        ? -1
        : b.categorySlug === product.categorySlug
          ? 1
          : 0
    )
    .slice(0, 3);

  return (
    <div className="pt-20 md:pt-24 bg-[#FBF8F2]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#77716A]">
          <Link to="/" className="hover:text-[#4A1827]">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link to={`/collections/${product.categorySlug}`} className="hover:text-[#4A1827]">
            {product.categoryName}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#282421] font-medium">{product.name}</span>
        </nav>

        {/* Main Product Split */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Gallery with Zoom */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-[4/3] overflow-hidden border border-[#C5A46D]/30 bg-white">
              <div
                onClick={() => setZoomed((z) => !z)}
                className={`h-full w-full cursor-zoom-in transition-transform duration-300 ${
                  zoomed ? 'scale-150 cursor-zoom-out' : 'scale-100'
                }`}
              >
                <JewelleryImage
                  src={activeImage}
                  alt={`${product.name} gallery view ${selectedImageIdx + 1}`}
                  className="h-full w-full"
                  imgClassName="h-full w-full object-cover"
                  eager
                />
              </div>

              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? 'Zoom out image' : 'Zoom in image'}
                className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 border border-[#C5A46D]/50 bg-[#FBF8F2]/90 backdrop-blur-xs px-3 py-1.5 text-xs font-medium text-[#282421] hover:bg-white transition-colors"
              >
                {zoomed ? (
                  <>
                    <ZoomOut className="h-3.5 w-3.5 text-[#4A1827]" />
                    <span>Reset Zoom</span>
                  </>
                ) : (
                  <>
                    <ZoomIn className="h-3.5 w-3.5 text-[#4A1827]" />
                    <span>Zoom</span>
                  </>
                )}
              </button>
            </div>

            {product.images.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-1">
                {product.images.map((imgUrl, idx) => (
                  <button
                    key={`${imgUrl}-${idx}`}
                    type="button"
                    onClick={() => {
                      setSelectedImageIdx(idx);
                      setZoomed(false);
                    }}
                    className={`h-20 w-24 shrink-0 overflow-hidden border transition-colors ${
                      selectedImageIdx === idx
                        ? 'border-[#4A1827] ring-1 ring-[#4A1827]'
                        : 'border-[#C5A46D]/30 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <JewelleryImage
                      src={imgUrl}
                      alt={`${product.name} thumbnail ${idx + 1}`}
                      className="h-full w-full"
                      imgClassName="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Enquiry-First Product Details */}
          <div className="lg:col-span-5 bg-white border border-[#C5A46D]/30 p-6 sm:p-8 lg:sticky lg:top-24">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#A9854F]">
              <span>{product.categoryName}</span>
              <span aria-hidden="true">·</span>
              <span>{product.metalColour}</span>
              {product.isSamplePreview && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Sample Design Preview</span>
                </>
              )}
            </div>

            <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#4A1827]">
              {product.name}
            </h1>

            <p className="mt-4 text-sm text-[#77716A] leading-relaxed">
              {product.description}
            </p>

            {/* Design Attributes */}
            <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-[#C5A46D]/20 py-4 text-xs">
              <div>
                <dt className="uppercase tracking-wider text-[#77716A]">
                  Jewellery Type
                </dt>
                <dd className="mt-1 font-medium text-[#282421]">
                  {product.jewelleryType}
                </dd>
              </div>
              <div>
                <dt className="uppercase tracking-wider text-[#77716A]">
                  Metal Colour
                </dt>
                <dd className="mt-1 font-medium text-[#282421]">
                  {product.metalColour}
                </dd>
              </div>
              <div>
                <dt className="uppercase tracking-wider text-[#77716A]">
                  Design Style
                </dt>
                <dd className="mt-1 font-medium text-[#282421]">
                  {product.designStyle}
                </dd>
              </div>
              <div>
                <dt className="uppercase tracking-wider text-[#77716A]">Occasion</dt>
                <dd className="mt-1 font-medium text-[#282421]">
                  {product.occasion}
                </dd>
              </div>
            </dl>

            {product.verifiedSpecs && (
              <div className="mt-4 border-b border-[#C5A46D]/20 pb-4">
                <p className="text-xs font-medium uppercase tracking-wider text-[#77716A]">
                  Showroom Specifications
                </p>
                <p className="mt-1 text-sm text-[#282421] leading-relaxed">
                  {product.verifiedSpecs}
                </p>
              </div>
            )}

            <div className="mt-5 bg-[#FBF8F2] border border-[#C5A46D]/25 p-4">
              <p className="text-xs font-semibold text-[#4A1827]">
                Enquiry-Based Pricing &amp; Transparent Rate Guidance
              </p>
              <p className="mt-1 text-xs text-[#77716A] leading-relaxed">
                Speak directly with our Malad West showroom for current in-store
                availability, detailed gold-rate calculation, and making charge
                transparency.
              </p>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() =>
                  openEnquiryModal({
                    title: 'Enquire Now',
                    subtitle: `Ask about ${product.name}, current gold rates, or custom options.`,
                    enquiryType: 'product',
                    interestedIn: product.name,
                    productId: product.id,
                    productName: product.name,
                  })
                }
                className="flex-1 bg-[#4A1827] hover:bg-[#35121F] text-[#FBF8F2] py-3.5 px-5 text-xs font-medium uppercase tracking-widest transition-colors"
              >
                Enquire Now
              </button>

              <button
                type="button"
                onClick={() =>
                  openEnquiryModal({
                    title: 'Contact for Availability',
                    subtitle: `Check showroom availability for ${product.name} at Parekh Road, Malad West.`,
                    enquiryType: 'store-visit',
                    interestedIn: `Availability: ${product.name}`,
                    productId: product.id,
                    productName: product.name,
                  })
                }
                className="flex-1 border border-[#C5A46D] hover:bg-[#F3EDE4] text-[#282421] py-3.5 px-5 text-xs font-medium uppercase tracking-widest transition-colors"
              >
                Contact for Availability
              </button>
            </div>

            <div className="mt-6 border-t border-[#C5A46D]/20 pt-5 space-y-2 text-xs text-[#77716A]">
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 text-[#A9854F] shrink-0" />
                <span>{STORE_INFO.fullAddress}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#A9854F] shrink-0" />
                <a
                  href={STORE_INFO.phoneHref}
                  className="font-medium text-[#4A1827] hover:underline tabular-nums"
                >
                  {STORE_INFO.phoneDisplay}
                </a>
                <span>· In-store Shopping &amp; Delivery</span>
              </div>
            </div>
          </div>
        </div>

        {/* Customisation Banner */}
        <div className="mt-14 border border-[#C5A46D]/30 bg-[#F3EDE4] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#A9854F]">
              Customisation Available
            </p>
            <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#4A1827]">
              Would you like to personalise this design?
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#77716A]">
              Discuss custom metal finish (Yellow Gold, Rose Gold, or Silver), sizing,
              or personalised design tweaks directly with our team.
            </p>
          </div>
          <Link
            to="/custom-jewellery"
            className="inline-flex items-center gap-2 bg-[#4A1827] hover:bg-[#35121F] text-[#FBF8F2] px-6 py-3.5 text-xs font-medium uppercase tracking-widest transition-colors shrink-0"
          >
            <span>Request Customisation</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Related Designs */}
        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#4A1827]">
              Related Designs
            </h2>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
