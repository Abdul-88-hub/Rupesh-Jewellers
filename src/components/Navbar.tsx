import { useEffect, useState } from 'react';
import { Menu, Phone, Search, X } from 'lucide-react';
import { STORE_INFO } from '../data/storeInfo';
import { useStore } from '../context/StoreContext';
import { Link, useRouter } from '../lib/router';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Collections', to: '/collections' },
  { label: 'Custom Jewellery', to: '/custom-jewellery' },
  { label: 'Reviews', to: '/reviews' },
  { label: 'Contact Us', to: '/contact' },
] as const;

export function Navbar() {
  const { pathname } = useRouter();
  const { setSearchOpen, openEnquiryModal } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const isHomeHero = pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  const useTransparent = isHomeHero && !scrolled && !drawerOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          useTransparent
            ? 'bg-gradient-to-b from-[#282421]/65 to-transparent text-[#FBF8F2]'
            : 'bg-[#FBF8F2]/92 backdrop-blur-md text-[#282421] border-b border-[#C5A46D]/25 shadow-sm'
        }`}
      >
        <div className="mx-auto flex h-16 md:h-20 max-w-7xl items-center justify-between gap-4 lg:gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Title */}
          <Link
            to="/"
            className="font-serif text-xl sm:text-2xl font-semibold tracking-wide whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A46D]"
          >
            {STORE_INFO.brandName}
          </Link>

          {/* Zone 2: Primary Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-7"
          >
            {NAV_LINKS.map((item) => {
              const active =
                item.to === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative py-1 text-[13px] font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A46D] ${
                    useTransparent
                      ? active
                        ? 'text-[#E4D2AA]'
                        : 'text-[#FBF8F2]/90 hover:text-[#E4D2AA]'
                      : active
                        ? 'text-[#4A1827]'
                        : 'text-[#282421]/85 hover:text-[#4A1827]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#C5A46D] transition-transform duration-200 origin-left ${
                      active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Search, Contact Icon & Primary CTA */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search jewellery"
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-[#C5A46D] ${
                useTransparent
                  ? 'text-[#FBF8F2] hover:bg-white/10'
                  : 'text-[#282421] hover:bg-[#F3EDE4]'
              }`}
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={1.75} />
            </button>

            <a
              href={STORE_INFO.phoneHref}
              aria-label={`Call ${STORE_INFO.phoneDisplay}`}
              className={`hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-[#C5A46D] ${
                useTransparent
                  ? 'text-[#FBF8F2] hover:bg-white/10'
                  : 'text-[#282421] hover:bg-[#F3EDE4]'
              }`}
            >
              <Phone className="h-[18px] w-[18px]" strokeWidth={1.75} />
            </a>

            <button
              type="button"
              onClick={() =>
                openEnquiryModal({
                  title: 'Enquire with Rupesh Jewellers',
                  interestedIn: 'General Jewellery Enquiry',
                  enquiryType: 'general',
                })
              }
              className="hidden sm:inline-flex items-center justify-center bg-[#C5A46D] hover:bg-[#A9854F] text-[#282421] font-medium text-xs tracking-wider uppercase px-5 py-2.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D]"
            >
              Enquire Now
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={drawerOpen}
              className={`lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-[#C5A46D] ${
                useTransparent
                  ? 'text-[#FBF8F2] hover:bg-white/10'
                  : 'text-[#282421] hover:bg-[#F3EDE4]'
              }`}
            >
              {drawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Glassmorphism Navigation Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-30 lg:hidden">
          <div
            className="fixed inset-0 bg-[#282421]/45 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <nav
            aria-label="Mobile Navigation"
            className="fixed top-16 left-0 right-0 bottom-0 overflow-y-auto bg-[#FBF8F2]/95 backdrop-blur-xl px-6 py-8 border-t border-[#C5A46D]/25"
          >
            <div className="flex flex-col space-y-1">
              {NAV_LINKS.map((item) => {
                const active =
                  item.to === '/'
                    ? pathname === '/'
                    : pathname.startsWith(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setDrawerOpen(false)}
                    className={`py-3.5 font-serif text-2xl border-b border-[#C5A46D]/15 transition-colors ${
                      active ? 'text-[#4A1827] font-semibold' : 'text-[#282421]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            <div className="mt-8 space-y-3">
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  openEnquiryModal({
                    title: 'Enquire with Rupesh Jewellers',
                    interestedIn: 'General Jewellery Enquiry',
                    enquiryType: 'general',
                  });
                }}
                className="w-full bg-[#4A1827] text-[#FBF8F2] py-3.5 text-xs font-medium tracking-widest uppercase hover:bg-[#35121F] transition-colors"
              >
                Enquire Now
              </button>
              <a
                href={STORE_INFO.phoneHref}
                className="flex w-full items-center justify-center gap-2 border border-[#C5A46D] py-3.5 text-xs font-medium tracking-widest uppercase text-[#282421] hover:bg-[#F3EDE4] transition-colors tabular-nums"
              >
                <Phone className="h-4 w-4 text-[#A9854F]" />
                <span>Call {STORE_INFO.phoneDisplay}</span>
              </a>
            </div>

            <div className="mt-8 border-t border-[#C5A46D]/20 pt-6 text-xs text-[#77716A] leading-relaxed">
              <p className="font-medium text-[#282421]">{STORE_INFO.brandName}</p>
              <p className="mt-1">{STORE_INFO.fullAddress}</p>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
