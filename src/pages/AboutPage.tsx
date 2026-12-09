import { HeartHandshake, MapPin, Phone, Scale, ShieldCheck, Sparkles } from 'lucide-react';
import { GENERATED_ASSETS, STORE_INFO } from '../data/storeInfo';
import { useStore } from '../context/StoreContext';
import { Link } from '../lib/router';
import { JewelleryImage } from '../components/JewelleryImage';

export function AboutPage() {
  const { openEnquiryModal } = useStore();

  return (
    <div className="pt-16 md:pt-20 bg-[#FBF8F2]">
      <section className="bg-[#35121F] text-[#FBF8F2] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#E4D2AA]">
            About {STORE_INFO.brandName} · {STORE_INFO.hindiName}
          </p>
          <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-semibold text-[#FBF8F2] max-w-3xl">
            More Than Jewellery. A Relationship Built on Trust.
          </h1>
          <p className="mt-4 max-w-2xl text-sm sm:text-base text-[#FBF8F2]/85 leading-relaxed">
            At Rupesh Jewellers, we believe choosing jewellery should be a special
            and comfortable experience—built around honest communication,
            transparent gold-rate guidance, and personalised care.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] lg:h-full overflow-hidden border border-[#C5A46D]/35 bg-white">
              <JewelleryImage
                src={GENERATED_ASSETS.yellowGold}
                alt="Traditional yellow gold jewellery at Rupesh Jewellers"
                className="h-full w-full"
                imgClassName="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#4A1827]">
              Personalised Jewellery Shopping in Malad West
            </h2>
            <p className="text-sm sm:text-base text-[#77716A] leading-relaxed">
              Serving customers from Shop No. 32/33, Parekh Road, Vijaykar Wadi in
              Malad West, Mumbai, Rupesh Jewellers offers curated collections across
              Rose Gold, Yellow Gold, and Silver jewellery alongside engagement rings
              and custom-designed creations.
            </p>
            <p className="text-sm sm:text-base text-[#77716A] leading-relaxed">
              Customers consistently highlight our detailed explanation of gold rates,
              reasonable making charges, helpful and polite staff, and dependable
              quality—creating relationships that families return to across
              generations, including patrons associated with us for over 13 years.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="border border-[#C5A46D]/30 bg-white p-5">
                <Scale className="h-5 w-5 text-[#4A1827]" strokeWidth={1.5} />
                <h3 className="mt-3 font-serif text-xl font-semibold text-[#282421]">
                  Transparent Gold Rates
                </h3>
                <p className="mt-1.5 text-xs text-[#77716A] leading-relaxed">
                  Clear, step-by-step explanations of gold rates and making charges so
                  you choose with complete clarity.
                </p>
              </div>
              <div className="border border-[#C5A46D]/30 bg-white p-5">
                <HeartHandshake className="h-5 w-5 text-[#4A1827]" strokeWidth={1.5} />
                <h3 className="mt-3 font-serif text-xl font-semibold text-[#282421]">
                  In-Store &amp; Delivery
                </h3>
                <p className="mt-1.5 text-xs text-[#77716A] leading-relaxed">
                  Personalised assistance during in-store visits and reliable, timely
                  delivery for your orders.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border border-[#C5A46D]/30 bg-white p-6">
            <Sparkles className="h-5 w-5 text-[#A9854F]" />
            <h3 className="mt-3 font-serif text-2xl font-semibold text-[#282421]">
              Rose Gold, Yellow Gold &amp; Silver
            </h3>
            <p className="mt-2 text-sm text-[#77716A] leading-relaxed">
              Thoughtfully curated styles spanning daily wear, engagement rings,
              festive sets, and gifting pieces.
            </p>
          </div>
          <div className="border border-[#C5A46D]/30 bg-white p-6">
            <ShieldCheck className="h-5 w-5 text-[#A9854F]" />
            <h3 className="mt-3 font-serif text-2xl font-semibold text-[#282421]">
              4.8/5 Across 87 Google Reviews
            </h3>
            <p className="mt-2 text-sm text-[#77716A] leading-relaxed">
              Our strongest recognition comes from real customers who appreciate
              honest dealings and attentive guidance.
            </p>
          </div>
          <div className="border border-[#C5A46D]/30 bg-white p-6">
            <MapPin className="h-5 w-5 text-[#A9854F]" />
            <h3 className="mt-3 font-serif text-2xl font-semibold text-[#282421]">
              Visit Us in Vijaykar Wadi
            </h3>
            <p className="mt-2 text-sm text-[#77716A] leading-relaxed">
              {STORE_INFO.fullAddress}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap gap-4">
          <button
            type="button"
            onClick={() =>
              openEnquiryModal({
                title: 'Connect with Rupesh Jewellers',
                interestedIn: 'Showroom Visit & Consultation',
                enquiryType: 'store-visit',
              })
            }
            className="bg-[#4A1827] hover:bg-[#35121F] text-[#FBF8F2] px-7 py-3.5 text-xs font-medium uppercase tracking-widest transition-colors"
          >
            Get in Touch
          </button>
          <a
            href={STORE_INFO.phoneHref}
            className="inline-flex items-center gap-2 border border-[#C5A46D] px-6 py-3.5 text-xs font-medium uppercase tracking-widest text-[#282421] hover:bg-[#F3EDE4] tabular-nums"
          >
            <Phone className="h-3.5 w-3.5 text-[#A9854F]" />
            <span>{STORE_INFO.phoneDisplay}</span>
          </a>
          <Link
            to="/collections"
            className="inline-flex items-center px-4 py-3.5 text-xs font-medium uppercase tracking-widest text-[#4A1827] hover:underline"
          >
            Explore Collections
          </Link>
        </div>
      </section>
    </div>
  );
}
