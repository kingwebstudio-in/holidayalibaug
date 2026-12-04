import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { fetchVillaPage } from '../../services/publicApi';
import { ApiError } from '../../services/api';
import { PageMeta, Villa } from '../../types';
import { VillaCard } from './VillaCard';

interface VillaShowcaseProps {
  onViewDetails: (villa: Villa) => void;
  onBookNow: (villa: Villa) => void;
}

export const VillaShowcase: React.FC<VillaShowcaseProps> = ({ onViewDetails, onBookNow }) => {
  const [items, setItems] = useState<Villa[]>([]);
  const [meta, setMeta] = useState<PageMeta | null>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading');
  const [error, setError] = useState<string | null>(null);
  const [nonce, setNonce] = useState(0);

  useEffect(() => {
    const ctl = new AbortController();
    setState((s) => (s === 'ready' ? 'ready' : 'loading'));
    fetchVillaPage({ pageSize: 6, sort: 'order' }, ctl.signal)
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
  }, [nonce]);

  return (
    <section id="villas" className="relative w-full bg-[#FBF7EF] py-10 sm:py-14 lg:py-16 scroll-mt-16">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8 sm:mb-10">
          <div className="max-w-xl">
            <span className="block text-[11px] font-semibold tracking-[0.22em] text-[#8A6218] uppercase mb-2">
              Our Villas
            </span>
            <h2 className="font-editorial text-[30px] sm:text-4xl lg:text-[42px] font-medium text-[#171916] leading-[1.1] mb-3">
              Villas in Alibaug for Every Escape
            </h2>
            <p className="text-[13.5px] sm:text-[15px] text-[#5C5A52] font-normal leading-relaxed">
              Discover our handpicked collection of private villas in Alibaug. From family holidays to getaways with friends, find a stay that fits your occasion.
            </p>
          </div>

          <Link
            to="/villas"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-[13px] font-semibold text-[#171916] bg-[#FAF6EE] hover:bg-[#F2EAE0] border border-[#DDD5C5] rounded-[8px] shadow-xs transition-all shrink-0 self-start md:self-auto"
          >
            <span>View All Villas</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Villa Collection Grid: 1 column on mobile, spacious 2 columns on tablet/desktop */}
        <div
          id="villa-collection-grid"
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

          {state === 'ready' && items.length === 0 && (
            <div className="md:col-span-2 p-8 rounded-[14px] border border-[#EAE3D8] bg-white text-center text-sm text-[#68675F]">
              Our property collection is being updated. Please check back soon.
            </div>
          )}

          {items.map((villa) => (
            <VillaCard
              key={villa.id}
              villa={villa}
              onViewDetails={onViewDetails}
              onBookNow={onBookNow}
            />
          ))}
        </div>

        {meta && meta.total > items.length && (
          <div className="mt-8 flex justify-center">
            <Link
              to="/villas"
              className="inline-flex items-center gap-2 px-6 py-3 text-[13px] font-semibold text-[#092D28] bg-white hover:bg-[#F5EFE4] border border-[#DDD5C5] rounded-[8px] shadow-xs transition-all"
            >
              <span>Browse All {meta.total} Villas</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};
