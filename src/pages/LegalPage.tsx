import { STORE_INFO } from '../data/storeInfo';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
}

export function LegalPage({ mode }: LegalPageProps) {
  return (
    <div className="pt-24 pb-20 bg-[#FBF8F2]">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#A9854F]">
          {STORE_INFO.brandName}
        </p>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-[#4A1827]">
          {mode === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
        </h1>

        {mode === 'privacy' ? (
          <div className="mt-8 space-y-5 text-sm text-[#282421] leading-relaxed bg-white border border-[#C5A46D]/30 p-6 sm:p-8">
            <p>
              Rupesh Jewellers respects your privacy. Information submitted through
              our product, custom jewellery, or store contact enquiry forms (your
              name, mobile number, and design notes) is used solely by our Malad West
              showroom team to respond to your enquiry and provide personalised
              customer assistance.
            </p>
            <p>
              Recent search terms saved for convenience remain locally in your
              browser storage and can be cleared at any time.
            </p>
            <p>
              This website integrates Google Maps features to help you locate our
              store at {STORE_INFO.fullAddress}. Use of Google Maps features is
              subject to the Google Maps / Google Earth Additional Terms of Service
              and the Google Privacy Policy.
            </p>
            <p>
              For questions regarding your enquiry data, please call{' '}
              <a href={STORE_INFO.phoneHref} className="text-[#4A1827] underline tabular-nums">
                {STORE_INFO.phoneDisplay}
              </a>
              .
            </p>
          </div>
        ) : (
          <div className="mt-8 space-y-5 text-sm text-[#282421] leading-relaxed bg-white border border-[#C5A46D]/30 p-6 sm:p-8">
            <p>
              This digital flagship website serves as a product discovery, custom
              jewellery enquiry, and store information platform for{' '}
              {STORE_INFO.brandName} ({STORE_INFO.fullAddress}).
            </p>
            <p>
              Items marked as Sample Preview are representative visual showcases for
              design inspiration. Final design availability, applicable gold rates,
              making charges, and delivery timelines are confirmed directly by our
              showroom team during in-store or telephone consultation.
            </p>
            <p>
              Online checkout or payment processing is not offered on this website.
              Please contact {STORE_INFO.phoneDisplay} or visit our Parekh Road
              showroom for personalised assistance.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
