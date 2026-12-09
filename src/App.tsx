import { useEffect, useState } from 'react';
import { EnquiryModal } from './components/EnquiryModal';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';
import { Navbar } from './components/Navbar';
import { SearchOverlay } from './components/SearchOverlay';
import { StoreProvider } from './context/StoreContext';
import { RouterProvider, useRouter } from './lib/router';
import { AboutPage } from './pages/AboutPage';
import { AdminPage } from './pages/AdminPage';
import { CollectionPage } from './pages/CollectionPage';
import { ContactPage } from './pages/ContactPage';
import { CustomJewelleryPage } from './pages/CustomJewelleryPage';
import { HomePage } from './pages/HomePage';
import { LegalPage } from './pages/LegalPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ReviewsPage } from './pages/ReviewsPage';

function AppRoutes() {
  const { pathname } = useRouter();
  const clean = pathname.replace(/\/+$/, '') || '/';

  if (clean === '/') return <HomePage />;
  if (clean === '/collections') return <CollectionPage />;
  if (clean.startsWith('/collections/')) {
    return <CollectionPage slug={clean.replace('/collections/', '')} />;
  }
  if (clean.startsWith('/product/')) {
    return <ProductDetailPage slug={clean.replace('/product/', '')} />;
  }
  if (clean === '/custom-jewellery') return <CustomJewelleryPage />;
  if (clean === '/about') return <AboutPage />;
  if (clean === '/reviews') return <ReviewsPage />;
  if (clean === '/contact') return <ContactPage />;
  if (clean === '/admin') return <AdminPage />;
  if (clean === '/privacy-policy') return <LegalPage mode="privacy" />;
  if (clean === '/terms-and-conditions') return <LegalPage mode="terms" />;

  return <HomePage />;
}

export default function App() {
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const onQuota = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuota);
  }, []);

  return (
    <ErrorBoundary>
      <RouterProvider>
        <StoreProvider>
          <div className="min-h-screen flex flex-col bg-[#FBF8F2] text-[#282421]">
            {mapsQuotaExceeded && (
              <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
                <span>
                  Google Maps Platform quota reached. If you are the app owner,
                  visit{' '}
                  <a
                    href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline font-semibold text-amber-950 hover:text-amber-800"
                  >
                    maps developer site
                  </a>{' '}
                  for instructions to update your account.
                </span>
              </div>
            )}

            <Navbar />
            <main className="flex-1">
              <AppRoutes />
            </main>
            <Footer />
            <MobileStickyBar />
            <SearchOverlay />
            <EnquiryModal />
          </div>
        </StoreProvider>
      </RouterProvider>
    </ErrorBoundary>
  );
}
