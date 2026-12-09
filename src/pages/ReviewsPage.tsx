import { Star } from 'lucide-react';
import { GOOGLE_PROFILE_REVIEW_THEMES, STORE_INFO } from '../data/storeInfo';
import { useStore } from '../context/StoreContext';

export function ReviewsPage() {
  const { reviews, openEnquiryModal } = useStore();

  return (
    <div className="pt-16 md:pt-20 bg-[#FBF8F2]">
      <section className="bg-[#35121F] text-[#FBF8F2] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#E4D2AA]">
            Customer Trust
          </p>
          <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-semibold text-[#FBF8F2]">
            Our Customers. Our Biggest Trust.
          </h1>
          <div className="mt-5 inline-flex flex-wrap items-center gap-4 border border-[#C5A46D]/40 bg-[#4A1827] px-5 py-3">
            <div className="flex items-center gap-1 text-[#C5A46D]">
              {[0, 1, 2, 3, 4].map((idx) => (
                <Star key={idx} className="h-4 w-4 fill-[#C5A46D]" />
              ))}
            </div>
            <span className="text-sm font-medium text-[#FBF8F2] tabular-nums">
              {STORE_INFO.rating}/{STORE_INFO.ratingOutOf} Google Rating ·{' '}
              {STORE_INFO.totalReviews} Google Reviews
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-12">
        {reviews.length > 0 && (
          <div>
            <h2 className="font-serif text-3xl font-semibold text-[#4A1827]">
              Verified Customer Testimonials
            </h2>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              {reviews.map((rev) => (
                <article
                  key={rev.id}
                  className="border border-[#C5A46D]/30 bg-white p-6 sm:p-8"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-medium uppercase tracking-wider text-[#A9854F]">
                      {rev.theme}
                    </span>
                    <div className="flex items-center gap-0.5 text-[#C5A46D]">
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star key={idx} className="h-3.5 w-3.5 fill-[#C5A46D]" />
                      ))}
                    </div>
                  </div>
                  <blockquote className="mt-4 font-serif text-2xl text-[#282421] leading-snug">
                    &ldquo;{rev.quote}&rdquo;
                  </blockquote>
                  <p className="mt-4 text-xs text-[#77716A]">
                    {rev.authorName} · {rev.sourceLabel}
                  </p>
                </article>
              ))}
            </div>
          </div>
        )}

        <div>
          <h2 className="font-serif text-3xl font-semibold text-[#4A1827]">
            What Visitors Highlight Most on Google
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#77716A]">
            To uphold strict authenticity, we only publish individual customer quotes
            with verified permission. Below are the core themes reflected across
            Rupesh Jewellers&rsquo; 87 Google reviews:
          </p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {GOOGLE_PROFILE_REVIEW_THEMES.map((item) => (
              <div
                key={item.id}
                className="border border-[#C5A46D]/30 bg-white p-6 sm:p-7"
              >
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#A9854F]">
                  Google Profile Theme
                </p>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-[#282421]">
                  {item.theme}
                </h3>
                <p className="mt-2.5 text-sm text-[#77716A] leading-relaxed">
                  {item.summary}
                </p>
                <p className="mt-4 text-xs text-[#77716A] tabular-nums">
                  {item.sourceLabel}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="border border-[#C5A46D]/35 bg-[#F3EDE4] p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#4A1827]">
              Experience Our Service in Person
            </h2>
            <p className="mt-2 text-sm text-[#77716A]">
              Visit Shop No. 32/33, Parekh Road, Vijaykar Wadi, Malad West or send us
              an enquiry.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              openEnquiryModal({
                title: 'Schedule a Showroom Visit or Enquiry',
                interestedIn: 'Showroom Visit',
                enquiryType: 'store-visit',
              })
            }
            className="bg-[#4A1827] hover:bg-[#35121F] text-[#FBF8F2] px-6 py-3.5 text-xs font-medium uppercase tracking-widest shrink-0 transition-colors"
          >
            Enquire Now
          </button>
        </div>
      </section>
    </div>
  );
}
