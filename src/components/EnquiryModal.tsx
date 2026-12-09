import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Phone, X } from 'lucide-react';
import { STORE_INFO } from '../data/storeInfo';
import { useStore } from '../context/StoreContext';
import { submitEnquiry } from '../lib/firestoreService';
import { FIELD_LIMITS } from '../types/jewellery';

export function EnquiryModal() {
  const { enquiryModal, closeEnquiryModal } = useStore();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [interestedIn, setInterestedIn] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  useEffect(() => {
    if (enquiryModal) {
      setInterestedIn(enquiryModal.interestedIn);
      setMessage(
        enquiryModal.productName
          ? `Hello Rupesh Jewellers, I would like to enquire about "${enquiryModal.productName}" (availability, customisation options, and current rate details).`
          : ''
      );
      setError(null);
      setSubmittedId(null);
    }
  }, [enquiryModal]);

  if (!enquiryModal) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const id = await submitEnquiry({
        fullName,
        phone,
        interestedIn,
        message,
        enquiryType: enquiryModal.enquiryType,
        productId: enquiryModal.productId,
        productName: enquiryModal.productName,
      });
      setSubmittedId(id);
      setFullName('');
      setPhone('');
      setMessage('');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to send your enquiry right now. Please call us directly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#282421]/60 backdrop-blur-md p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
    >
      <div className="relative w-full max-w-lg bg-[#FBF8F2]/96 backdrop-blur-xl border border-[#C5A46D]/40 p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={closeEnquiryModal}
          aria-label="Close enquiry dialog"
          className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full text-[#282421] hover:bg-[#F3EDE4] transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#A9854F]">
          Personalised Assistance
        </p>
        <h2
          id="enquiry-modal-title"
          className="mt-1 font-serif text-3xl font-semibold text-[#4A1827]"
        >
          {enquiryModal.title}
        </h2>
        {enquiryModal.subtitle && (
          <p className="mt-2 text-sm text-[#77716A] leading-relaxed">
            {enquiryModal.subtitle}
          </p>
        )}

        {submittedId ? (
          <div className="mt-6 border border-[#C5A46D]/40 bg-white p-6 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-[#4A1827]" />
            <h3 className="mt-3 font-serif text-2xl font-semibold text-[#282421]">
              Enquiry Received
            </h3>
            <p className="mt-2 text-sm text-[#77716A]">
              Thank you for reaching out to Rupesh Jewellers. Our showroom staff in
              Malad West will review your enquiry and connect with you shortly.
            </p>
            <div className="mt-5 flex flex-col sm:flex-row gap-3 justify-center">
              <button
                type="button"
                onClick={closeEnquiryModal}
                className="bg-[#4A1827] px-6 py-2.5 text-xs font-medium uppercase tracking-widest text-[#FBF8F2] hover:bg-[#35121F] transition-colors"
              >
                Continue Browsing
              </button>
              <a
                href={STORE_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 border border-[#C5A46D] px-5 py-2.5 text-xs font-medium uppercase tracking-widest text-[#282421] hover:bg-[#F3EDE4] transition-colors tabular-nums"
              >
                <Phone className="h-3.5 w-3.5 text-[#A9854F]" />
                <span>Call {STORE_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="modal-full-name"
                className="block text-xs font-medium uppercase tracking-wider text-[#282421]"
              >
                Full Name
              </label>
              <input
                id="modal-full-name"
                type="text"
                required
                maxLength={FIELD_LIMITS.fullNameMax}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your full name"
                className="mt-1.5 w-full border border-[#C5A46D]/45 bg-white px-3.5 py-2.5 text-sm text-[#282421] focus:border-[#4A1827] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="modal-phone"
                className="block text-xs font-medium uppercase tracking-wider text-[#282421]"
              >
                Mobile Number
              </label>
              <input
                id="modal-phone"
                type="tel"
                required
                maxLength={FIELD_LIMITS.phoneMax}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98XXX XXXXX"
                className="mt-1.5 w-full border border-[#C5A46D]/45 bg-white px-3.5 py-2.5 text-sm text-[#282421] tabular-nums focus:border-[#4A1827] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="modal-interested"
                className="block text-xs font-medium uppercase tracking-wider text-[#282421]"
              >
                Interested In
              </label>
              <input
                id="modal-interested"
                type="text"
                required
                maxLength={FIELD_LIMITS.interestedInMax}
                value={interestedIn}
                onChange={(e) => setInterestedIn(e.target.value)}
                placeholder="e.g., Engagement Ring, Rose Gold, Custom Design"
                className="mt-1.5 w-full border border-[#C5A46D]/45 bg-white px-3.5 py-2.5 text-sm text-[#282421] focus:border-[#4A1827] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="modal-message"
                className="block text-xs font-medium uppercase tracking-wider text-[#282421]"
              >
                Message
              </label>
              <textarea
                id="modal-message"
                rows={3}
                required
                maxLength={FIELD_LIMITS.messageMax}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share preferred metal, occasion, or questions..."
                className="mt-1.5 w-full border border-[#C5A46D]/45 bg-white px-3.5 py-2.5 text-sm text-[#282421] focus:border-[#4A1827] focus:outline-none"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="border border-[#4A1827]/30 bg-[#4A1827]/10 px-3.5 py-2.5 text-xs text-[#4A1827]"
              >
                {error}
              </p>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-2">
              <a
                href={STORE_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4A1827] hover:underline tabular-nums"
              >
                <Phone className="h-3.5 w-3.5 text-[#A9854F]" />
                <span>Prefer calling? {STORE_INFO.phoneDisplay}</span>
              </a>

              <button
                type="submit"
                disabled={submitting}
                className="bg-[#4A1827] hover:bg-[#35121F] disabled:opacity-60 text-[#FBF8F2] px-6 py-3 text-xs font-medium uppercase tracking-widest transition-colors whitespace-nowrap"
              >
                {submitting ? 'Sending Enquiry...' : 'Submit Enquiry'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
