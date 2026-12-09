import { Clock, MapPin, Navigation, Phone } from 'lucide-react';
import { STORE_INFO } from '../data/storeInfo';
import { CustomEnquiryForm } from '../components/CustomEnquiryForm';
import { StoreLocationMap } from '../components/StoreLocationMap';

export function ContactPage() {
  return (
    <div className="pt-16 md:pt-20 bg-[#FBF8F2]">
      <section className="bg-[#35121F] text-[#FBF8F2] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#E4D2AA]">
            Contact &amp; Store Location
          </p>
          <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-semibold text-[#FBF8F2]">
            We Welcome You to Rupesh Jewellers.
          </h1>
          <p className="mt-4 max-w-2xl text-sm sm:text-base text-[#FBF8F2]/85 leading-relaxed">
            Reach out for jewellery availability, gold-rate explanations, custom
            design discussions, or directions to our Malad West showroom.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-[#C5A46D]/30 bg-white p-6 sm:p-8 space-y-5">
              <h2 className="font-serif text-3xl font-semibold text-[#4A1827]">
                Showroom Details
              </h2>

              <div className="flex items-start gap-3.5 text-sm">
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

              <div className="flex items-start gap-3.5 text-sm">
                <Phone className="mt-0.5 h-5 w-5 text-[#A9854F] shrink-0" />
                <div>
                  <p className="font-semibold text-[#282421]">Contact Number</p>
                  <a
                    href={STORE_INFO.phoneHref}
                    className="mt-0.5 inline-block text-[#4A1827] font-medium hover:underline tabular-nums"
                  >
                    {STORE_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 text-sm">
                <Clock className="mt-0.5 h-5 w-5 text-[#A9854F] shrink-0" />
                <div>
                  <p className="font-semibold text-[#282421]">Opening Hours</p>
                  <p className="mt-0.5 text-xs text-[#77716A] leading-relaxed">
                    {STORE_INFO.hoursNote}
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={STORE_INFO.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#4A1827] hover:bg-[#35121F] text-[#FBF8F2] px-5 py-3 text-xs font-medium uppercase tracking-widest transition-colors"
                >
                  <Navigation className="h-3.5 w-3.5 text-[#E4D2AA]" />
                  <span>Get Directions</span>
                </a>
                <a
                  href={STORE_INFO.phoneHref}
                  className="inline-flex items-center gap-2 border border-[#C5A46D] hover:bg-[#F3EDE4] text-[#282421] px-5 py-3 text-xs font-medium uppercase tracking-widest transition-colors tabular-nums"
                >
                  <Phone className="h-3.5 w-3.5 text-[#A9854F]" />
                  <span>Call Now</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-serif text-3xl font-semibold text-[#4A1827] mb-2">
              Send an Enquiry
            </h2>
            <p className="text-sm text-[#77716A] mb-6">
              Share your name, mobile number, and what you are looking for.
            </p>
            <CustomEnquiryForm mode="general" defaultInterest="Store & Jewellery Enquiry" />
          </div>
        </div>

        <div className="mt-14">
          <h2 className="font-serif text-3xl font-semibold text-[#4A1827] mb-5">
            Find Us in Malad West
          </h2>
          <StoreLocationMap />
        </div>
      </section>
    </div>
  );
}
