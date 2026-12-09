import { Compass, MessageSquare, Sparkles } from 'lucide-react';
import { GENERATED_ASSETS } from '../data/storeInfo';
import { CustomEnquiryForm } from '../components/CustomEnquiryForm';
import { JewelleryImage } from '../components/JewelleryImage';

export function CustomJewelleryPage() {
  return (
    <div className="pt-16 md:pt-20 bg-[#FBF8F2]">
      <section className="bg-[#4A1827] text-[#FBF8F2] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#E4D2AA]">
            Custom Jewellery Design
          </p>
          <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-semibold text-[#FBF8F2] max-w-3xl">
            Your Design. Your Story. Our Craftsmanship.
          </h1>
          <p className="mt-4 max-w-2xl text-sm sm:text-base text-[#FBF8F2]/85 leading-relaxed">
            Whether you are envisioning an engagement ring, a contemporary rose gold
            pendant, or a traditional gold piece adapted for your family occasion,
            our team works closely with you from concept to delivery.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          <div className="border border-[#C5A46D]/30 bg-white p-6">
            <Compass className="h-5 w-5 text-[#A9854F]" />
            <h2 className="mt-3 font-serif text-2xl font-semibold text-[#282421]">
              01. Share Your Vision
            </h2>
            <p className="mt-2 text-sm text-[#77716A] leading-relaxed">
              Send us your design idea, occasion details, and preferred metal tone
              using the enquiry form below or by calling our showroom.
            </p>
          </div>
          <div className="border border-[#C5A46D]/30 bg-white p-6">
            <MessageSquare className="h-5 w-5 text-[#A9854F]" />
            <h2 className="mt-3 font-serif text-2xl font-semibold text-[#282421]">
              02. Personal Consultation &amp; Clarity
            </h2>
            <p className="mt-2 text-sm text-[#77716A] leading-relaxed">
              Discuss design refinements, transparent gold rates, and reasonable
              making charges directly with our polite showroom team.
            </p>
          </div>
          <div className="border border-[#C5A46D]/30 bg-white p-6">
            <Sparkles className="h-5 w-5 text-[#A9854F]" />
            <h2 className="mt-3 font-serif text-2xl font-semibold text-[#282421]">
              03. Craftsmanship &amp; Timely Delivery
            </h2>
            <p className="mt-2 text-sm text-[#77716A] leading-relaxed">
              Your bespoke piece is crafted with care and prepared for in-store
              pickup or delivery in line with agreed timelines.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] lg:h-full overflow-hidden border border-[#C5A46D]/35 bg-white">
              <JewelleryImage
                src={GENERATED_ASSETS.customAtelier}
                alt="Hand-drawn jewellery design sketch and craftsmanship calipers"
                className="h-full w-full"
                imgClassName="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-serif text-3xl font-semibold text-[#4A1827] mb-2">
              Start Your Custom Design Enquiry
            </h2>
            <p className="text-sm text-[#77716A] mb-6">
              Fill out the form below and our Malad West team will contact you to
              discuss your custom creation.
            </p>
            <CustomEnquiryForm mode="custom" />
          </div>
        </div>
      </section>
    </div>
  );
}
