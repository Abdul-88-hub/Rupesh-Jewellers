import { useState, type FormEvent } from 'react';
import { CheckCircle2, Phone } from 'lucide-react';
import { STORE_INFO } from '../data/storeInfo';
import { submitEnquiry } from '../lib/firestoreService';
import { FIELD_LIMITS, type EnquiryType } from '../types/jewellery';

interface CustomEnquiryFormProps {
  mode?: 'custom' | 'general';
  defaultInterest?: string;
}

const CUSTOM_TYPES = [
  'Engagement Ring',
  'Gold Necklace / Set',
  'Rose Gold Jewellery',
  'Silver Jewellery',
  'Gold Earrings / Jhumkas',
  'Gold Chain / Bracelet',
  'Bespoke Family Design',
] as const;

export function CustomEnquiryForm({
  mode = 'custom',
  defaultInterest = 'Engagement Ring',
}: CustomEnquiryFormProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [interestedIn, setInterestedIn] = useState(defaultInterest);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const enquiryType: EnquiryType = mode === 'custom' ? 'custom' : 'general';

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await submitEnquiry({
        fullName,
        phone,
        interestedIn,
        message,
        enquiryType,
      });
      setSubmitted(true);
      setFullName('');
      setPhone('');
      setMessage('');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not submit your enquiry right now. Please call us directly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="border border-[#C5A46D]/40 bg-white p-6 sm:p-8">
        <CheckCircle2 className="h-9 w-9 text-[#4A1827]" />
        <h3 className="mt-3 font-serif text-2xl font-semibold text-[#282421]">
          {mode === 'custom' ? 'Custom Design Enquiry Sent' : 'Enquiry Sent'}
        </h3>
        <p className="mt-2 text-sm text-[#77716A] leading-relaxed">
          Thank you for connecting with {STORE_INFO.brandName}. Our team will review
          your notes and reach out shortly to discuss designs and transparent rate
          details.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="border border-[#C5A46D] px-5 py-2.5 text-xs font-medium uppercase tracking-widest text-[#282421] hover:bg-[#F3EDE4] transition-colors"
          >
            Send Another Enquiry
          </button>
          <a
            href={STORE_INFO.phoneHref}
            className="inline-flex items-center gap-2 bg-[#4A1827] px-5 py-2.5 text-xs font-medium uppercase tracking-widest text-[#FBF8F2] hover:bg-[#35121F] transition-colors tabular-nums"
          >
            <Phone className="h-3.5 w-3.5 text-[#E4D2AA]" />
            <span>Call {STORE_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-[#C5A46D]/35 bg-white p-6 sm:p-8 space-y-4"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`enquiry-name-${mode}`}
            className="block text-xs font-medium uppercase tracking-wider text-[#282421]"
          >
            {mode === 'custom' ? 'Name' : 'Full Name'}
          </label>
          <input
            id={`enquiry-name-${mode}`}
            type="text"
            required
            maxLength={FIELD_LIMITS.fullNameMax}
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your name"
            className="mt-1.5 w-full border border-[#C5A46D]/45 bg-[#FBF8F2] px-3.5 py-2.5 text-sm text-[#282421] focus:border-[#4A1827] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor={`enquiry-phone-${mode}`}
            className="block text-xs font-medium uppercase tracking-wider text-[#282421]"
          >
            {mode === 'custom' ? 'Phone Number' : 'Mobile Number'}
          </label>
          <input
            id={`enquiry-phone-${mode}`}
            type="tel"
            required
            maxLength={FIELD_LIMITS.phoneMax}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className="mt-1.5 w-full border border-[#C5A46D]/45 bg-[#FBF8F2] px-3.5 py-2.5 text-sm text-[#282421] tabular-nums focus:border-[#4A1827] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor={`enquiry-type-${mode}`}
          className="block text-xs font-medium uppercase tracking-wider text-[#282421]"
        >
          {mode === 'custom' ? 'Jewellery Type' : 'Interested In'}
        </label>
        {mode === 'custom' ? (
          <select
            id={`enquiry-type-${mode}`}
            value={interestedIn}
            onChange={(e) => setInterestedIn(e.target.value)}
            className="mt-1.5 w-full border border-[#C5A46D]/45 bg-[#FBF8F2] px-3.5 py-2.5 text-sm text-[#282421] focus:border-[#4A1827] focus:bg-white focus:outline-none"
          >
            {CUSTOM_TYPES.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        ) : (
          <input
            id={`enquiry-type-${mode}`}
            type="text"
            required
            maxLength={FIELD_LIMITS.interestedInMax}
            value={interestedIn}
            onChange={(e) => setInterestedIn(e.target.value)}
            placeholder="Gold, Rose Gold, Silver, Engagement Ring, or Custom Design"
            className="mt-1.5 w-full border border-[#C5A46D]/45 bg-[#FBF8F2] px-3.5 py-2.5 text-sm text-[#282421] focus:border-[#4A1827] focus:bg-white focus:outline-none"
          />
        )}
      </div>

      <div>
        <label
          htmlFor={`enquiry-msg-${mode}`}
          className="block text-xs font-medium uppercase tracking-wider text-[#282421]"
        >
          {mode === 'custom' ? 'Describe Your Design' : 'Message'}
        </label>
        <textarea
          id={`enquiry-msg-${mode}`}
          rows={3}
          required
          maxLength={FIELD_LIMITS.messageMax}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={
            mode === 'custom'
              ? 'Share preferred metal (Yellow Gold, Rose Gold, Silver), style inspiration, or occasion...'
              : 'Tell us what you are looking for or when you plan to visit our Malad West store...'
          }
          className="mt-1.5 w-full border border-[#C5A46D]/45 bg-[#FBF8F2] px-3.5 py-2.5 text-sm text-[#282421] focus:border-[#4A1827] focus:bg-white focus:outline-none"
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

      <div className="pt-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <button
          type="submit"
          disabled={submitting}
          className="bg-[#4A1827] hover:bg-[#35121F] disabled:opacity-60 text-[#FBF8F2] px-7 py-3 text-xs font-medium uppercase tracking-widest transition-colors whitespace-nowrap"
        >
          {submitting
            ? 'Submitting...'
            : mode === 'custom'
              ? 'Enquire About Custom Designs'
              : 'Submit Enquiry'}
        </button>

        <span className="text-xs text-[#77716A]">
          Or call{' '}
          <a
            href={STORE_INFO.phoneHref}
            className="font-medium text-[#4A1827] hover:underline tabular-nums"
          >
            {STORE_INFO.phoneDisplay}
          </a>
        </span>
      </div>
    </form>
  );
}
