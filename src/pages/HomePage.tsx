import { useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Gem,
  HeartHandshake,
  MapPin,
  MessageCircleHeart,
  Navigation,
  Phone,
  Scale,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import {
  GENERATED_ASSETS,
  GOOGLE_PROFILE_REVIEW_THEMES,
  resolveImageSrc,
  STORE_INFO,
  TRUST_PILLARS,
} from '../data/storeInfo';
import { useStore } from '../context/StoreContext';
import { Link } from '../lib/router';
import { CustomEnquiryForm } from '../components/CustomEnquiryForm';
import { JewelleryImage } from '../components/JewelleryImage';
import { ProductCard } from '../components/ProductCard';
import { StoreLocationMap } from '../components/StoreLocationMap';

const TRUST_ICONS = [Scale, Gem, HeartHandshake, Sparkles, ShieldCheck] as const;

export function HomePage() {
  const { banner, categories, products, reviews, openEnquiryModal } = useStore();
  const [reviewSlide, setReviewSlide] = useState(0);

  const featuredProducts = products.filter((p) => p.featured).slice(0, 6);
  const displayProducts =
    featuredProducts.length > 0 ? featuredProducts : products.slice(0, 6);

  const testimonialCards = [
    ...reviews.map((r) => ({
      id: r.id,
      theme: r.theme,
      body: `"${r.quote}"`,
      attribution: `${r.authorName} · ${r.sourceLabel}`,
      rating: r.rating,
    })),
    ...GOOGLE_PROFILE_REVIEW_THEMES.map((t) => ({
      id: t.id,
      theme: t.theme,
      body: t.summary,
      attribution: t.sourceLabel,
      rating: 5,
    })),
  ];

  const activeReview = testimonialCards[reviewSlide % testimonialCards.length];

  return (
    <div>
      {/* SECTION 01: HERO BANNER */}
      <section className="relative min-h-[84vh] lg:min-h-[92vh] flex items-end md:items-center overflow-hidden bg-[#282421]">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={resolveImageSrc(banner.imageUrl) || GENERATED_ASSETS.hero}
            alt="Rupesh Jewellers gold necklace and engagement ring showcase"
            loading="eager"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center animate-hero-zoom"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#282421]/88 via-[#282421]/60 to-[#282421]/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#282421]/75 via-transparent to-[#282421]/30" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-28 pb-16 md:py-28">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.26em] text-[#E4D2AA]">
              {STORE_INFO.brandName} · {STORE_INFO.hindiName} · Malad West
            </p>
            <h1 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#FBF8F2] leading-[1.08] tracking-tight">
              {banner.headline}
            </h1>
            <p className="mt-5 max-w-xl text-sm sm:text-base text-[#FBF8F2]/88 leading-relaxed">
              {banner.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/collections"
                className="inline-flex items-center gap-2 bg-[#C5A46D] hover:bg-[#E4D2AA] text-[#282421] px-7 py-3.5 text-xs font-semibold uppercase tracking-widest transition-colors whitespace-nowrap"
              >
                <span>{banner.primaryCtaLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 border border-[#E4D2AA]/70 bg-[#282421]/35 backdrop-blur-xs hover:bg-[#FBF8F2] hover:text-[#282421] text-[#FBF8F2] px-7 py-3.5 text-xs font-medium uppercase tracking-widest transition-colors whitespace-nowrap"
              >
                <span>{banner.secondaryCtaLabel}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02: BRAND TRUST BAR */}
      <section
        aria-label="Store Trust Highlights"
        className="bg-white border-b border-[#C5A46D]/25"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#C5A46D]/25">
            <div className="flex items-center gap-3.5 py-3 sm:py-1 sm:pr-6">
              <Star className="h-5 w-5 text-[#A9854F] shrink-0" strokeWidth={1.6} />
              <div>
                <p className="font-serif text-xl font-semibold text-[#282421] tabular-nums">
                  {STORE_INFO.rating}/{STORE_INFO.ratingOutOf} Google Rating
                </p>
                <p className="text-xs text-[#77716A]">Verified Google Business Profile</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 py-3 sm:py-1 sm:px-6">
              <MessageCircleHeart
                className="h-5 w-5 text-[#A9854F] shrink-0"
                strokeWidth={1.6}
              />
              <div>
                <p className="font-serif text-xl font-semibold text-[#282421] tabular-nums">
                  {STORE_INFO.totalReviews} Customer Reviews
                </p>
                <p className="text-xs text-[#77716A]">Long-standing family patronage</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 py-3 sm:py-1 sm:px-6">
              <Scale className="h-5 w-5 text-[#A9854F] shrink-0" strokeWidth={1.6} />
              <div>
                <p className="font-serif text-xl font-semibold text-[#282421]">
                  Transparent Gold Rate Info
                </p>
                <p className="text-xs text-[#77716A]">Detailed explanation &amp; clarity</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 py-3 sm:py-1 sm:pl-6">
              <HeartHandshake
                className="h-5 w-5 text-[#A9854F] shrink-0"
                strokeWidth={1.6}
              />
              <div>
                <p className="font-serif text-xl font-semibold text-[#282421]">
                  Personalised Service
                </p>
                <p className="text-xs text-[#77716A]">In-store Shopping · Delivery</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03: EXPLORE OUR COLLECTIONS */}
      <section className="bg-[#FBF8F2] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#A9854F]">
                Curated Categories
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#4A1827]">
                Explore Our Collections
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#77716A] leading-relaxed">
              Browse Rose Gold, Yellow Gold, Silver, engagement rings, and bespoke
              design categories crafted around your occasions.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
            {categories.map((cat, idx) => {
              const spanClass =
                idx === 0
                  ? 'lg:col-span-7'
                  : idx === 1
                    ? 'lg:col-span-5'
                    : idx < 5
                      ? 'lg:col-span-4'
                      : 'lg:col-span-4';

              const hasPhoto = Boolean(cat.imageUrl);

              return (
                <Link
                  key={cat.id}
                  to={`/collections/${cat.slug}`}
                  className={`group relative flex flex-col overflow-hidden border border-[#C5A46D]/30 bg-white transition-all duration-300 hover:border-[#4A1827]/50 hover:shadow-md ${spanClass}`}
                >
                  {hasPhoto ? (
                    <div
                      className={`relative overflow-hidden bg-[#F3EDE4] ${
                        idx === 0 ? 'aspect-[16/10]' : 'aspect-[4/3]'
                      }`}
                    >
                      <JewelleryImage
                        src={cat.imageUrl}
                        alt={cat.name}
                        className="h-full w-full"
                        imgClassName="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        motifLabel={cat.name}
                      />
                    </div>
                  ) : (
                    <div className="relative aspect-[4/3] bg-[#F3EDE4] flex flex-col items-center justify-center p-8 text-center">
                      <div className="pointer-events-none absolute inset-4 border border-[#C5A46D]/35 transition-colors group-hover:border-[#4A1827]/40" />
                      <Compass
                        className="h-8 w-8 text-[#A9854F] mb-3"
                        strokeWidth={1.25}
                      />
                      <span className="font-serif text-2xl font-semibold text-[#4A1827]">
                        {cat.name}
                      </span>
                      <span className="mt-1 text-[11px] uppercase tracking-[0.2em] text-[#77716A]">
                        Malad West Showroom
                      </span>
                    </div>
                  )}

                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <h3 className="font-serif text-2xl font-semibold text-[#282421] group-hover:text-[#4A1827] transition-colors">
                        {cat.name}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-[#77716A] leading-relaxed">
                        {cat.shortDescription}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-widest text-[#4A1827] group-hover:text-[#A9854F] transition-colors">
                      <span>Explore Collection</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 04: FEATURED JEWELLERY */}
      <section className="bg-white py-16 lg:py-24 border-y border-[#C5A46D]/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#A9854F]">
                Design Showcase
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#4A1827]">
                Featured Jewellery
              </h2>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <p className="max-w-sm text-xs text-[#77716A] leading-relaxed">
                Items marked Sample Preview are layout demonstrations. Enquire for
                current in-store designs and transparent gold-rate guidance.
              </p>
              <Link
                to="/collections"
                className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-widest text-[#4A1827] hover:text-[#A9854F] whitespace-nowrap shrink-0"
              >
                <span>View All Designs</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {displayProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 05: CUSTOM JEWELLERY DESIGN */}
      <section id="custom-jewellery" className="bg-[#F3EDE4] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col">
              <div className="relative flex-1 min-h-[320px] lg:min-h-full overflow-hidden border border-[#C5A46D]/35 bg-white">
                <JewelleryImage
                  src={GENERATED_ASSETS.customAtelier}
                  alt="Custom jewellery sketch and craftsmanship tools at Rupesh Jewellers"
                  className="h-full w-full"
                  imgClassName="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#A9854F]">
                Customised Creations
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#4A1827]">
                Your Design. Your Story. Our Craftsmanship.
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#77716A] leading-relaxed max-w-2xl">
                Looking for something unique? Explore personalised jewellery designs
                created around your preferences and special moments. Share your idea
                below and our showroom team will guide you through design options and
                transparent pricing.
              </p>

              <div className="mt-8">
                <CustomEnquiryForm mode="custom" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 06: WHY CHOOSE RUPESH JEWELLERS */}
      <section className="bg-[#FBF8F2] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#A9854F]">
              Why Choose Us
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#4A1827]">
              A Jewellery Experience Built on Trust.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TRUST_PILLARS.map((pillar, idx) => {
              const Icon = TRUST_ICONS[idx % TRUST_ICONS.length];
              return (
                <div
                  key={pillar.number}
                  className="bg-white border border-[#C5A46D]/25 p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-2xl font-semibold text-[#C5A46D] tabular-nums">
                        {pillar.number}.
                      </span>
                      <Icon className="h-5 w-5 text-[#4A1827]" strokeWidth={1.5} />
                    </div>
                    <h3 className="mt-4 font-serif text-2xl font-semibold text-[#282421]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#77716A] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 07: ENGAGEMENT & SPECIAL OCCASIONS */}
      <section className="bg-[#4A1827] text-[#FBF8F2] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#E4D2AA]">
                Engagement &amp; Milestones
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#FBF8F2]">
                For Moments Worth Remembering.
              </h2>
              <p className="mt-4 max-w-lg text-sm sm:text-base text-[#FBF8F2]/85 leading-relaxed">
                Find a design that makes your special moments even more meaningful.
                Discover classic yellow gold solitaires, refined rose gold bands, and
                custom-made engagement rings crafted with personal attention.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/collections/engagement-rings"
                  className="inline-flex items-center gap-2 bg-[#C5A46D] hover:bg-[#E4D2AA] text-[#282421] px-7 py-3.5 text-xs font-semibold uppercase tracking-widest transition-colors"
                >
                  <span>Explore Engagement Designs</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] lg:h-full overflow-hidden border border-[#C5A46D]/35">
                <JewelleryImage
                  src={GENERATED_ASSETS.engagement}
                  alt="Engagement rings in yellow gold and rose gold on burgundy velvet"
                  className="h-full w-full"
                  imgClassName="h-full w-full object-cover"
                  variant="burgundy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 08: CUSTOMER REVIEWS */}
      <section className="bg-white py-16 lg:py-24 border-b border-[#C5A46D]/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#A9854F]">
                Verified Feedback
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#4A1827]">
                Our Customers. Our Biggest Trust.
              </h2>
            </div>
            <div className="flex items-center gap-4 border border-[#C5A46D]/35 bg-[#FBF8F2] px-5 py-3">
              <div className="flex items-center gap-1 text-[#C5A46D]">
                {[0, 1, 2, 3, 4].map((idx) => (
                  <Star key={idx} className="h-4 w-4 fill-[#C5A46D]" />
                ))}
              </div>
              <div className="text-xs tabular-nums">
                <span className="font-semibold text-[#282421]">
                  {STORE_INFO.rating}/{STORE_INFO.ratingOutOf} Google Rating
                </span>
                <span className="mx-1.5 text-[#C5A46D]">·</span>
                <span className="text-[#77716A]">
                  {STORE_INFO.totalReviews} Google Reviews
                </span>
              </div>
            </div>
          </div>

          <div className="mt-10 border border-[#C5A46D]/30 bg-[#FBF8F2] p-8 sm:p-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
              <div className="max-w-3xl">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#A9854F]">
                  {activeReview.theme}
                </p>
                <blockquote className="mt-3 font-serif text-2xl sm:text-3xl font-medium text-[#282421] leading-snug">
                  {activeReview.body}
                </blockquote>
                <p className="mt-4 text-xs font-medium text-[#77716A] tabular-nums">
                  {activeReview.attribution}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setReviewSlide((prev) =>
                      prev === 0 ? testimonialCards.length - 1 : prev - 1
                    )
                  }
                  aria-label="Previous highlight"
                  className="inline-flex h-11 w-11 items-center justify-center border border-[#C5A46D]/45 bg-white text-[#282421] hover:border-[#4A1827] hover:bg-[#F3EDE4] transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="text-xs text-[#77716A] tabular-nums">
                  {(reviewSlide % testimonialCards.length) + 1} /{' '}
                  {testimonialCards.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setReviewSlide((prev) => (prev + 1) % testimonialCards.length)
                  }
                  aria-label="Next highlight"
                  className="inline-flex h-11 w-11 items-center justify-center border border-[#C5A46D]/45 bg-white text-[#282421] hover:border-[#4A1827] hover:bg-[#F3EDE4] transition-colors"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between flex-wrap gap-3">
            <p className="text-xs text-[#77716A]">
              Summaries reflect recurring themes from verified Google Business Profile
              reviews.
            </p>
            <Link
              to="/reviews"
              className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-widest text-[#4A1827] hover:text-[#A9854F]"
            >
              <span>Read All Highlights</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 09: ABOUT RUPESH JEWELLERS */}
      <section className="bg-[#FBF8F2] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] lg:h-full overflow-hidden border border-[#C5A46D]/30 bg-white">
                <JewelleryImage
                  src={GENERATED_ASSETS.yellowGold}
                  alt="Yellow gold jewellery display at Rupesh Jewellers"
                  className="h-full w-full"
                  imgClassName="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#A9854F]">
                About {STORE_INFO.brandName}
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#4A1827]">
                More Than Jewellery. A Relationship Built on Trust.
              </h2>
              <p className="mt-5 text-sm sm:text-base text-[#77716A] leading-relaxed">
                At Rupesh Jewellers, we believe choosing jewellery should be a special
                and comfortable experience. From exploring beautiful designs to
                understanding gold rates, our focus is on transparent communication,
                personalised assistance and helping customers find jewellery that feels
                right for them.
              </p>
              <p className="mt-4 text-sm text-[#77716A] leading-relaxed">
                Located on Parekh Road in Vijaykar Wadi, Malad West, our showroom
                welcomes visitors for both in-store shopping and delivery across Rose
                Gold, Yellow Gold, Silver, engagement rings, and custom designs.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    openEnquiryModal({
                      title: 'Get in Touch with Rupesh Jewellers',
                      interestedIn: 'Store Consultation & Designs',
                      enquiryType: 'general',
                    })
                  }
                  className="bg-[#4A1827] hover:bg-[#35121F] text-[#FBF8F2] px-7 py-3.5 text-xs font-medium uppercase tracking-widest transition-colors"
                >
                  Get in Touch
                </button>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-widest text-[#4A1827] hover:text-[#A9854F]"
                >
                  <span>About Our Showroom</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: VISIT OUR STORE */}
      <section className="bg-white py-16 lg:py-24 border-t border-[#C5A46D]/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#A9854F]">
                Visit Our Store
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#4A1827]">
                We Welcome You to Rupesh Jewellers.
              </h2>

              <div className="mt-6 space-y-5 border-t border-[#C5A46D]/25 pt-6 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-1 h-5 w-5 text-[#A9854F] shrink-0" />
                  <div>
                    <p className="font-semibold text-[#282421]">
                      {STORE_INFO.brandName} ({STORE_INFO.hindiName})
                    </p>
                    <p className="mt-1 text-[#77716A] leading-relaxed">
                      {STORE_INFO.fullAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 text-[#A9854F] shrink-0" />
                  <div>
                    <p className="font-semibold text-[#282421]">Phone</p>
                    <a
                      href={STORE_INFO.phoneHref}
                      className="mt-0.5 inline-block text-[#4A1827] font-medium hover:underline tabular-nums"
                    >
                      {STORE_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-5 w-5 text-[#A9854F] shrink-0" />
                  <div>
                    <p className="font-semibold text-[#282421]">Showroom Timings</p>
                    <p className="mt-0.5 text-xs text-[#77716A] leading-relaxed">
                      {STORE_INFO.hoursNote}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={STORE_INFO.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#4A1827] hover:bg-[#35121F] text-[#FBF8F2] px-6 py-3 text-xs font-medium uppercase tracking-widest transition-colors"
                >
                  <Navigation className="h-3.5 w-3.5 text-[#E4D2AA]" />
                  <span>Get Directions</span>
                </a>
                <a
                  href={STORE_INFO.phoneHref}
                  className="inline-flex items-center gap-2 border border-[#C5A46D] hover:bg-[#F3EDE4] text-[#282421] px-6 py-3 text-xs font-medium uppercase tracking-widest transition-colors tabular-nums"
                >
                  <Phone className="h-3.5 w-3.5 text-[#A9854F]" />
                  <span>Call Now</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <StoreLocationMap />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11: FINAL CTA */}
      <section className="relative bg-[#4A1827] text-[#FBF8F2] py-16 lg:py-20 overflow-hidden">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-[#E4D2AA]">
            Beautiful Designs · Transparent Dealings · Customer Trust
          </p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#FBF8F2]">
            Find the Jewellery That Feels Like Yours.
          </h2>
          <p className="mt-4 mx-auto max-w-xl text-sm sm:text-base text-[#FBF8F2]/85 leading-relaxed">
            Explore beautiful designs or connect with us for personalised assistance.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/collections"
              className="bg-[#C5A46D] hover:bg-[#E4D2AA] text-[#282421] px-7 py-3.5 text-xs font-semibold uppercase tracking-widest transition-colors"
            >
              Explore Collections
            </Link>
            <a
              href={STORE_INFO.phoneHref}
              className="inline-flex items-center gap-2 border border-[#E4D2AA]/70 hover:bg-[#FBF8F2] hover:text-[#282421] text-[#FBF8F2] px-7 py-3.5 text-xs font-medium uppercase tracking-widest transition-colors tabular-nums"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>Call {STORE_INFO.brandName}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
