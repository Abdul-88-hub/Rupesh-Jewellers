import { MapPin, Phone, Star } from 'lucide-react';
import { STORE_INFO } from '../data/storeInfo';
import { useStore } from '../context/StoreContext';
import { Link } from '../lib/router';

export function Footer() {
  const { openEnquiryModal } = useStore();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#35121F] text-[#FBF8F2] border-t border-[#C5A46D]/25 pb-16 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand */}
          <div>
            <Link to="/" className="font-serif text-2xl font-semibold tracking-wide text-[#FBF8F2]">
              {STORE_INFO.brandName}
            </Link>
            <p className="mt-1 text-sm text-[#E4D2AA]">{STORE_INFO.hindiName}</p>
            <p className="mt-4 text-xs leading-relaxed text-[#FBF8F2]/80">
              Trusted jewellery store in Malad West, Mumbai offering Rose Gold,
              Yellow Gold, Silver jewellery, engagement rings, and customised designs
              built on transparent gold-rate guidance.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 text-xs text-[#E4D2AA] tabular-nums">
              <Star className="h-3.5 w-3.5 fill-[#C5A46D] text-[#C5A46D]" />
              <span>
                {STORE_INFO.rating}/{STORE_INFO.ratingOutOf} Google Rating ·{' '}
                {STORE_INFO.totalReviews} Reviews
              </span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-medium text-[#E4D2AA]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-[#FBF8F2]/85">
              <li>
                <Link to="/" className="hover:text-[#E4D2AA] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#E4D2AA] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/collections" className="hover:text-[#E4D2AA] transition-colors">
                  Collections
                </Link>
              </li>
              <li>
                <Link
                  to="/custom-jewellery"
                  className="hover:text-[#E4D2AA] transition-colors"
                >
                  Custom Jewellery
                </Link>
              </li>
              <li>
                <Link to="/reviews" className="hover:text-[#E4D2AA] transition-colors">
                  Reviews
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#E4D2AA] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Information */}
          <div>
            <h3 className="font-serif text-lg font-medium text-[#E4D2AA]">
              Contact Information
            </h3>
            <div className="mt-4 space-y-3 text-xs leading-relaxed text-[#FBF8F2]/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 text-[#C5A46D] shrink-0" />
                <span>{STORE_INFO.fullAddress}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#C5A46D] shrink-0" />
                <a
                  href={STORE_INFO.phoneHref}
                  className="hover:text-[#E4D2AA] transition-colors tabular-nums"
                >
                  {STORE_INFO.phoneDisplay}
                </a>
              </div>
              <p className="text-[#FBF8F2]/70">
                Services: In-store Shopping · Delivery
              </p>
            </div>
          </div>

          {/* Column 4: Customer Assistance */}
          <div>
            <h3 className="font-serif text-lg font-medium text-[#E4D2AA]">
              Customer Assistance
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-[#FBF8F2]/85">
              <li>
                <button
                  type="button"
                  onClick={() =>
                    openEnquiryModal({
                      title: 'Store Enquiry',
                      interestedIn: 'In-store Shopping & Rate Information',
                      enquiryType: 'store-visit',
                    })
                  }
                  className="hover:text-[#E4D2AA] transition-colors text-left"
                >
                  Store Enquiries
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    openEnquiryModal({
                      title: 'Custom Design Enquiry',
                      interestedIn: 'Customised Jewellery Design',
                      enquiryType: 'custom',
                    })
                  }
                  className="hover:text-[#E4D2AA] transition-colors text-left"
                >
                  Custom Design Enquiries
                </button>
              </li>
              <li>
                <a
                  href={STORE_INFO.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E4D2AA] transition-colors"
                >
                  Location &amp; Directions
                </a>
              </li>
              <li className="pt-2 border-t border-[#C5A46D]/15">
                <Link
                  to="/admin"
                  className="text-[#E4D2AA]/80 hover:text-[#E4D2AA] transition-colors"
                >
                  Showroom Management
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#C5A46D]/20 pt-6 text-xs text-[#FBF8F2]/70">
          <p className="tabular-nums">
            &copy; {currentYear} {STORE_INFO.brandName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-[#E4D2AA] transition-colors">
              Privacy Policy
            </Link>
            <Link
              to="/terms-and-conditions"
              className="hover:text-[#E4D2AA] transition-colors"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
