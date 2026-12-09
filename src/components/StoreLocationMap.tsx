import { useEffect, useRef, useState } from 'react';
import {
  AdvancedMarker,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  APILoadingStatus,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import { STORE_INFO } from '../data/storeInfo';

const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) || '';

interface ResolvedPlace {
  lat: number;
  lng: number;
  displayName: string;
  formattedAddress: string;
  mapsUri?: string;
}

function StoreMapCanvas() {
  const placesLib = useMapsLibrary('places');
  const loadingStatus = useApiLoadingStatus();
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace | null>(null);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();
  const lastQueryKeyRef = useRef<string | null>(null);

  useEffect(() => {
    if (!placesLib) return;
    const queryKey = STORE_INFO.googleMapsQuery;
    if (lastQueryKeyRef.current === queryKey) return;
    lastQueryKeyRef.current = queryKey;

    let cancelled = false;

    async function resolveStorePlace() {
      try {
        const primaryResp = await placesLib!.Place.searchByText({
          textQuery: STORE_INFO.googleMapsQuery,
          fields: ['location', 'displayName', 'formattedAddress', 'googleMapsURI'],
          region: 'IN',
          language: 'en',
          maxResultCount: 1,
        });

        let match = primaryResp.places?.[0];
        if (!match?.location) {
          const fallbackResp = await placesLib!.Place.searchByText({
            textQuery: STORE_INFO.fallbackQuery,
            fields: ['location', 'displayName', 'formattedAddress', 'googleMapsURI'],
            region: 'IN',
            language: 'en',
            maxResultCount: 1,
          });
          match = fallbackResp.places?.[0];
        }

        if (cancelled) return;

        if (match?.location) {
          setResolvedPlace({
            lat: match.location.lat(),
            lng: match.location.lng(),
            displayName: match.displayName || STORE_INFO.brandName,
            formattedAddress: match.formattedAddress || STORE_INFO.fullAddress,
            mapsUri: match.googleMapsURI ?? undefined,
          });
        } else {
          setLookupError('Location coordinates unavailable. Use Get Directions to open Google Maps.');
        }
      } catch (err: unknown) {
        if (cancelled) return;
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('429') ||
          msg.includes('OVER_QUERY_LIMIT')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setLookupError('Interactive map preview unavailable. Use Get Directions to view our showroom on Google Maps.');
      }
    }

    void resolveStorePlace();

    return () => {
      cancelled = true;
    };
  }, [placesLib]);

  if (
    loadingStatus === APILoadingStatus.FAILED ||
    loadingStatus === APILoadingStatus.AUTH_FAILURE ||
    lookupError
  ) {
    return (
      <div className="flex h-[380px] sm:h-[440px] w-full flex-col items-center justify-center border border-[#C5A46D]/35 bg-[#F3EDE4] p-8 text-center">
        <MapPin className="h-9 w-9 text-[#4A1827]" />
        <p className="mt-3 font-serif text-2xl font-semibold text-[#282421]">
          {STORE_INFO.brandName}
        </p>
        <p className="mt-1 max-w-md text-sm text-[#77716A]">
          {STORE_INFO.fullAddress}
        </p>
        <a
          href={STORE_INFO.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 bg-[#4A1827] px-6 py-3 text-xs font-medium uppercase tracking-widest text-[#FBF8F2] hover:bg-[#35121F] transition-colors"
        >
          <Navigation className="h-3.5 w-3.5 text-[#E4D2AA]" />
          <span>Open in Google Maps</span>
        </a>
      </div>
    );
  }

  if (!resolvedPlace) {
    return (
      <div className="flex h-[380px] sm:h-[440px] w-full flex-col items-center justify-center border border-[#C5A46D]/30 bg-[#F3EDE4] p-8 text-center">
        <MapPin className="h-8 w-8 text-[#A9854F]" />
        <p className="mt-3 text-xs font-medium uppercase tracking-[0.18em] text-[#77716A]">
          Loading Malad West Showroom Map...
        </p>
      </div>
    );
  }

  return (
    <div className="relative h-[380px] sm:h-[440px] w-full border border-[#C5A46D]/35 overflow-hidden">
      <GoogleMap
        defaultCenter={{ lat: resolvedPlace.lat, lng: resolvedPlace.lng }}
        defaultZoom={16}
        mapId="DEMO_MAP_ID"
        gestureHandling="cooperative"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        <AdvancedMarker
          ref={markerRef}
          position={{ lat: resolvedPlace.lat, lng: resolvedPlace.lng }}
          title={STORE_INFO.brandName}
          onClick={() => setInfoOpen(true)}
        >
          <Pin
            background="#4A1827"
            borderColor="#C5A46D"
            glyphColor="#E4D2AA"
            scale={1.2}
          />
        </AdvancedMarker>

        {infoOpen && marker && (
          <InfoWindow
            anchor={marker}
            maxWidth={260}
            onCloseClick={() => setInfoOpen(false)}
          >
            <div className="p-1 text-[#282421]">
              <p className="font-serif text-base font-semibold text-[#4A1827]">
                {STORE_INFO.brandName}
              </p>
              <p className="mt-0.5 text-xs text-[#77716A] leading-snug">
                {STORE_INFO.addressLine1}, {STORE_INFO.addressLine2}
              </p>
              <a
                href={resolvedPlace.mapsUri || STORE_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#4A1827] hover:underline"
              >
                <span>Get Directions</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
}

export function StoreLocationMap() {
  if (!MAPS_API_KEY) {
    return (
      <div className="flex h-[380px] sm:h-[440px] w-full flex-col items-center justify-center border border-[#C5A46D]/35 bg-[#F3EDE4] p-8 text-center">
        <MapPin className="h-9 w-9 text-[#4A1827]" />
        <p className="mt-3 font-serif text-2xl font-semibold text-[#282421]">
          {STORE_INFO.brandName}
        </p>
        <p className="mt-1 max-w-md text-sm text-[#77716A]">
          {STORE_INFO.fullAddress}
        </p>
        <a
          href={STORE_INFO.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 bg-[#4A1827] px-6 py-3 text-xs font-medium uppercase tracking-widest text-[#FBF8F2] hover:bg-[#35121F] transition-colors"
        >
          <Navigation className="h-3.5 w-3.5 text-[#E4D2AA]" />
          <span>Get Directions</span>
        </a>
      </div>
    );
  }

  return (
    <APIProvider
      apiKey={MAPS_API_KEY}
      libraries={['places', 'marker']}
      language="en"
      region="IN"
    >
      <StoreMapCanvas />
    </APIProvider>
  );
}
