import React, { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronLeft, ChevronRight, SearchX } from 'lucide-react';
import { SiteHeader } from '../components/layout/SiteHeader';
import { MobileNavigation } from '../components/layout/MobileNavigation';
import { SiteFooter } from '../components/layout/SiteFooter';
import { PropertyFilters } from '../components/home/PropertyFilters';
import { VillaCard } from '../components/home/VillaCard';
import { ToastContainer, ToastMessage } from '../components/ui/Toast';
import { DemoModeBanner } from '../components/common/DemoModeBanner';
import { fetchFacets, fetchVillaPage } from '../services/publicApi';
import { ApiError } from '../services/api';
import { PageMeta, Villa, VillaFacets, VillaFilters } from '../types';
import { useSeo } from '../hooks/useSeo';
import { DEFAULT_KEYWORDS } from '../lib/seoDefaults';

const VillaDetailModal = lazy(() =>
  import('../components/villas/VillaDetailModal').then((m) => ({ default: m.VillaDetailModal }))
);
const BookingEnquiryModal = lazy(() =>
  import('../components/booking/BookingEnquiryModal').then((m) => ({ default: m.BookingEnquiryModal }))
);

function useDebounce<T>(value: T, ms: number): T {
  const [v, setV] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setV(value), ms);
    return () => clearTimeout(t);
  }, [value, ms]);
  return v;
}

export const VillasPage: React.FC = () => {
  const navigate = useNavigate();
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [selectedVilla, setSelectedVilla] = useState<Villa | null>(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [bookingParams, setBookingParams] = useState<{ villaId?: string; villaName?: string }>({});
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const [filters, setFilters] = useState<VillaFilters>({ pageSize: 8 });
  const [facets, setFacets] = useState<VillaFacets | null>(null);
  const [items, setItems] = useState<Villa[]>([]);
  const [meta, setMeta] = useState<PageMeta | null>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading');
  const [error, setError] = useState<string | null>(null);
  const [nonce, setNonce] = useState(0);
  const gridRef = useRef<HTMLDivElement>(null);
  const debounced = useDebounce(filters, 350);

  useSeo({
    title: 'All Luxury Villas in Alibaug | Holiday Alibag',
    description:
      'Browse and filter our complete collection of private pool villas, beachfront stays and holiday homes in Alibaug.',
    keywords: DEFAULT_KEYWORDS,
    path: '/villas',
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    fetchFacets().then(setFacets).catch(() => undefined);
  }, [nonce]);

  useEffect(() => {
    const ctl = new AbortController();
    setState((s) => (s === 'ready' ? 'ready' : 'loading'));
    fetchVillaPage(debounced, ctl.signal)
      .then((r) => {
        setItems(r.items);
        setMeta(r.meta);
        setState('ready');
        setError(null);
      })
      .catch((e) => {
        if (e instanceof ApiError && e.code === 'aborted') return;
        setError(e instanceof ApiError ? e.message : 'Properties could not be loaded.');
        setState('error');
      });
    return () => ctl.abort();
  }, [debounced, nonce]);

  const addToast = (title: string, message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, title, message, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 5000);
  };

  const activeCount = useMemo(
    () =>
      ['q', 'location', 'type', 'guests', 'bedrooms', 'minPrice', 'maxPrice', 'featured'].filter(
        (k) => (filters as Record<string, unknown>)[k] !== undefined
      ).length + (filters.sort && filters.sort !== 'order' ? 1 : 0),
    [filters]
  );

  const reset = useCallback(() => setFilters({ pageSize: 8 }), []);
  const goTo = (page: number) => {
    setFilters((f) => ({ ...f, page }));
    gridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const catalogueEmpty = state === 'ready' && facets !== null && facets.total === 0;

  const handleViewVillaDetails = (villa: Villa) => navigate(`/villas/${villa.slug}`);
  const handleBookVilla = (villa: Villa) => {
    setBookingParams({ villaId: villa.id, villaName: villa.name });
    setIsBookingModalOpen(true);
  };
  const handleGeneralEnquiry = () => {
    setBookingParams({});
    setIsBookingModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FBF7EF] text-[#171916] flex flex-col font-sans selection:bg-[#D8AD57]/30 selection:text-[#092D28]">
      <SiteHeader onOpenMobileNav={() => setIsMobileNavOpen(true)} onEnquire={handleGeneralEnquiry} />

      <main className="flex-1 pt-24 sm:pt-28 pb-14 sm:pb-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="mb-6 sm:mb-8">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#092D28] hover:text-[#8A6218] transition-colors mb-3"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>
            <span className="block text-[11px] font-semibold tracking-[0.22em] text-[#8A6218] uppercase mb-1.5">
              Our Collection
            </span>
            <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[44px] font-medium text-[#171916] leading-tight mb-2">
              All Villas in Alibaug
            </h1>
            <p className="text-sm sm:text-[15px] text-[#5C5A52] max-w-2xl">
              Search and filter our complete collection of private pool villas and coastal holiday homes by location, group size, bedrooms or price.
            </p>
          </div>

          <PropertyFilters
            facets={facets}
            value={filters}
            onChange={setFilters}
            onReset={reset}
            activeCount={activeCount}
          />

          <div
            id="villa-collection-grid"
            ref={gridRef}
            className={`grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 scroll-mt-24 transition-opacity ${
              state === 'loading' && items.length ? 'opacity-60' : ''
            }`}
            aria-busy={state === 'loading'}
          >
            {state === 'loading' &&
              !items.length &&
              [0, 1, 2, 3].map((i) => (
                <div key={i} className="h-[420px] rounded-[14px] bg-[#F0EAE1] animate-pulse" aria-hidden="true" />
              ))}

            {state === 'error' && (
              <div
                role="alert"
                className="md:col-span-2 p-8 rounded-[14px] border border-[#EAE3D8] bg-white text-center text-sm text-[#68675F]"
              >
                <p className="mb-3 max-w-xl mx-auto">{error ?? 'Properties could not be loaded.'}</p>
                <button
                  onClick={() => setNonce((n) => n + 1)}
                  className="px-5 py-2 text-xs font-semibold text-[#171916] bg-[#E8C77F] hover:bg-[#D8AD57] rounded-md"
                >
                  Try again
                </button>
              </div>
            )}

            {catalogueEmpty && (
              <div className="md:col-span-2 p-8 rounded-[14px] border border-[#EAE3D8] bg-white text-center text-sm text-[#68675F]">
                Our property collection is being updated. Please check back soon.
              </div>
            )}

            {state === 'ready' && !catalogueEmpty && items.length === 0 && (
              <div className="md:col-span-2 p-10 rounded-[14px] border border-[#EAE3D8] bg-white text-center">
                <SearchX className="w-8 h-8 mx-auto text-[#B58B35] mb-2" />
                <p className="text-base font-semibold text-[#171916]">No properties match these filters</p>
                <p className="text-xs text-[#68675F] mt-1 mb-4">
                  Try fewer filters, a different location or a smaller group size.
                </p>
                <button
                  onClick={reset}
                  className="px-5 py-2 text-xs font-semibold text-[#171916] bg-[#E8C77F] hover:bg-[#D8AD57] rounded-md"
                >
                  Reset filters
                </button>
              </div>
            )}

            {items.map((villa) => (
              <VillaCard
                key={villa.id}
                villa={villa}
                onViewDetails={handleViewVillaDetails}
                onBookNow={handleBookVilla}
              />
            ))}
          </div>

          {meta && meta.totalPages > 1 && (
            <nav className="flex items-center justify-between mt-8 text-xs text-[#68675F]" aria-label="Property pages">
              <span>
                {meta.total} properties · page {meta.page} of {meta.totalPages}
              </span>
              <div className="flex items-center gap-2">
                <button
                  disabled={meta.page <= 1}
                  onClick={() => goTo(meta.page - 1)}
                  className="flex items-center gap-1 px-3.5 py-2 rounded-[6px] border border-[#DDD8CF] bg-white font-semibold text-[#171916] disabled:opacity-40 hover:bg-[#F5EFE4]"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous
                </button>
                <button
                  disabled={meta.page >= meta.totalPages}
                  onClick={() => goTo(meta.page + 1)}
                  className="flex items-center gap-1 px-3.5 py-2 rounded-[6px] border border-[#DDD8CF] bg-white font-semibold text-[#171916] disabled:opacity-40 hover:bg-[#F5EFE4]"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </nav>
          )}
        </div>
      </main>

      <SiteFooter onSelectVilla={(v) => navigate(`/villas/${v.slug}`)} onEnquire={handleGeneralEnquiry} />

      <MobileNavigation
        isOpen={isMobileNavOpen}
        onClose={() => setIsMobileNavOpen(false)}
        onEnquire={handleGeneralEnquiry}
      />

      <Suspense fallback={null}>
        <VillaDetailModal
          villa={selectedVilla}
          onClose={() => setSelectedVilla(null)}
          onBookEnquiry={handleBookVilla}
          onSelectVilla={handleViewVillaDetails}
        />
        <BookingEnquiryModal
          isOpen={isBookingModalOpen}
          onClose={() => setIsBookingModalOpen(false)}
          initialParams={bookingParams}
          onShowToast={addToast}
        />
        <DemoModeBanner />
      </Suspense>

      <ToastContainer toasts={toasts} onDismiss={(id) => setToasts((p) => p.filter((t) => t.id !== id))} />
    </div>
  );
};
