import React from 'react';
import { ArrowRight, Home, MapPin, Users } from 'lucide-react';
import { HeroMedia } from '../common/HeroMedia';
import { useOptionalSiteData } from '../../context/SiteDataContext';

interface HeroSectionProps {
  onExploreVillas?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExploreVillas }) => {
  const settings = useOptionalSiteData()?.settings ?? null;

  const handleExplore = () => {
    if (onExploreVillas) {
      onExploreVillas();
      return;
    }
    const target = document.getElementById('villas');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative w-full min-h-[470px] sm:min-h-[540px] lg:min-h-[600px] xl:min-h-[640px] flex flex-col justify-between overflow-hidden pt-20 sm:pt-24 pb-0"
    >
      {/* Background Image with Cinematic Framing */}
      <div className="absolute inset-0 z-0">
        <HeroMedia image={settings?.heroImage} video={settings?.heroVideo} />
        {/* Dark gradient overlay for editorial typography contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#041A17]/90 via-[#062420]/55 to-[#062420]/15 lg:from-[#041A17]/85 lg:via-[#062420]/45 lg:to-transparent" />
        {/* Subtle top scrim for header legibility */}
        <div className="absolute top-0 left-0 right-0 h-28 bg-gradient-to-b from-[#041A17]/65 to-transparent pointer-events-none" />
        {/* Subtle bottom darkening for highlights strip */}
        <div className="absolute bottom-0 left-0 right-0 h-36 bg-gradient-to-t from-[#041A17]/80 via-[#041A17]/35 to-transparent pointer-events-none" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 max-w-[1440px] mx-auto w-full px-5 sm:px-8 lg:px-12 flex-1 flex flex-col justify-center py-8 sm:py-12">
        <div className="max-w-xl lg:max-w-2xl flex flex-col items-start">
          {/* Eyebrow Label */}
          <span className="text-[11px] sm:text-xs font-semibold tracking-[0.24em] text-[#E8C77F] uppercase mb-3 sm:mb-4 drop-shadow-sm">
            Luxury Villas in Alibaug
          </span>

          {/* Editorial Serif 2-Line Headline */}
          <h1 className="font-editorial text-[40px] sm:text-5xl lg:text-[62px] xl:text-[68px] font-normal text-white leading-[1.02] tracking-tight mb-4 sm:mb-5 drop-shadow">
            <span className="block">Handpicked Villas</span>
            <span className="block italic font-light text-[#FDF9F3]">in Alibaug</span>
          </h1>

          {/* Supporting Copy */}
          <p className="text-[14px] sm:text-base lg:text-[17px] text-white/90 max-w-md lg:max-w-lg font-light leading-relaxed mb-6 sm:mb-8 drop-shadow-sm">
            Private pool villas, beachside homes and serene getaways for your next holiday in Alibaug.
          </p>

          {/* Primary CTA */}
          <button
            type="button"
            onClick={handleExplore}
            className="inline-flex items-center gap-2.5 px-6 py-3 sm:px-7 sm:py-3.5 text-[13px] sm:text-sm font-semibold text-[#171916] bg-gradient-to-r from-[#E8C77F] to-[#D8AD57] hover:from-[#F0D597] hover:to-[#E0B55E] active:scale-[0.98] rounded-[7px] shadow-lg transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span>Explore Villas</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          {/* Three Compact Highlights */}
          <div className="w-full mt-8 sm:mt-10 pt-2 flex flex-wrap sm:flex-nowrap items-center gap-x-4 gap-y-2.5 sm:gap-x-6 text-white/95">
            <div className="flex items-center gap-2 text-[11.5px] sm:text-[13px] font-medium">
              <Home className="w-4 h-4 text-[#E8C77F] shrink-0" />
              <span className="whitespace-nowrap">Curated Villas</span>
            </div>
            <span className="hidden sm:inline-block w-px h-4 bg-white/25" aria-hidden="true" />
            <div className="flex items-center gap-2 text-[11.5px] sm:text-[13px] font-medium">
              <MapPin className="w-4 h-4 text-[#E8C77F] shrink-0" />
              <span className="whitespace-nowrap">Prime Locations</span>
            </div>
            <span className="hidden sm:inline-block w-px h-4 bg-white/25" aria-hidden="true" />
            <div className="flex items-center gap-2 text-[11.5px] sm:text-[13px] font-medium">
              <Users className="w-4 h-4 text-[#E8C77F] shrink-0" />
              <span className="whitespace-nowrap">Family &amp; Group Friendly</span>
            </div>
          </div>
        </div>
      </div>

      {/* Curved Wave Bottom Transition into Ivory Content (#FBF7EF) */}
      <div className="relative w-full leading-none z-10 -mb-[1px] pointer-events-none">
        <svg
          viewBox="0 0 1440 72"
          fill="none"
          preserveAspectRatio="none"
          className="w-full h-9 sm:h-12 lg:h-16 text-[#FBF7EF]"
          aria-hidden="true"
        >
          <path
            d="M0,28 C320,68 720,8 1080,46 C1260,64 1370,38 1440,24 L1440,72 L0,72 Z"
            fill="#FBF7EF"
          />
        </svg>
      </div>
    </section>
  );
};
