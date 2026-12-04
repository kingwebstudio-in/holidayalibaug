import React, { useState } from 'react';
import {
  Heart,
  Waves,
  Sun,
  Home,
  Trees,
  Users,
  Sparkles,
  MapPin,
  ArrowRight,
  BedDouble,
  Bath,
  Utensils,
  Wifi,
  Car,
  Wind,
  Tv,
  Flame,
  Dog,
  Music,
  FlaskConical,
} from 'lucide-react';
import { Villa } from '../../types';
import { SafeImage } from '../common/SafeImage';

interface VillaCardProps {
  villa: Villa;
  onViewDetails: (villa: Villa) => void;
  onBookNow: (villa: Villa) => void;
}

const ICONS: Record<string, React.ElementType> = {
  waves: Waves,
  sun: Sun,
  home: Home,
  tree: Trees,
  users: Users,
  sparkles: Sparkles,
  sofa: Sparkles,
  'map-pin': MapPin,
  utensils: Utensils,
  wifi: Wifi,
  car: Car,
  wind: Wind,
  tv: Tv,
  flame: Flame,
  dog: Dog,
  music: Music,
};

export const AmenityIcon: React.FC<{ name: string; className?: string }> = ({
  name,
  className = 'w-4 h-4 text-[#7A6B52] shrink-0',
}) => {
  const I = ICONS[name] ?? Sparkles;
  return <I className={className} />;
};

export const VillaCard: React.FC<VillaCardProps> = ({ villa, onViewDetails, onBookNow }) => {
  const [isLiked, setIsLiked] = useState(false);
  const preview = villa.amenities.slice(0, 3);

  return (
    <article className="group bg-white rounded-[14px] border border-[#E6DED0] overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col">
      {/* Property Featured Image */}
      <div className="relative aspect-[1.58/1] w-full overflow-hidden bg-[#F5EFE4]">
        <SafeImage
          src={villa.image}
          widths={[480, 800]}
          sizes="(min-width:768px) 46vw, 94vw"
          width={800}
          height={506}
          alt={villa.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Badges (only when present in actual data) */}
        <div className="absolute top-3 left-3 z-10 flex flex-col items-start gap-1.5">
          {villa.badge && (
            <span className="px-3 py-1 text-[11.5px] font-semibold tracking-wide text-[#171916] bg-[#E8C77F] rounded-full shadow-sm">
              {villa.badge}
            </span>
          )}
          {villa.isDemo && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-white bg-[#171916]/80 rounded-full">
              <FlaskConical className="w-2.5 h-2.5 text-[#E8C77F]" />
              Sample listing
            </span>
          )}
        </div>

        {/* Favourite Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setIsLiked(!isLiked);
          }}
          className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/95 hover:bg-white flex items-center justify-center shadow-sm transition-transform active:scale-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D8AD57]"
          aria-label={isLiked ? `Remove ${villa.name} from favourites` : `Save ${villa.name} to favourites`}
          aria-pressed={isLiked}
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isLiked ? 'fill-red-500 text-red-500' : 'text-[#68675F] hover:text-red-500'
            }`}
          />
        </button>
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 lg:p-6 flex-1 flex flex-col justify-between">
        <div>
          {/* Property Category */}
          <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#8A6218]">
            {villa.propertyType}
          </p>

          {/* Villa Name */}
          <h3 className="font-editorial text-[22px] sm:text-[24px] font-semibold text-[#171916] leading-snug mt-1">
            {villa.name}
          </h3>

          {/* Location */}
          {villa.location && (
            <p className="flex items-center gap-1.5 text-[13px] text-[#5C5A52] mt-1">
              <MapPin className="w-3.5 h-3.5 text-[#B58B35] shrink-0" />
              <span className="truncate">{villa.location}</span>
            </p>
          )}

          {/* Capacity Info */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-3 text-[13px] font-medium text-[#3B3934]">
            <span className="inline-flex items-center gap-1.5">
              <BedDouble className="w-4 h-4 text-[#6B665D] shrink-0" />
              {villa.bedrooms} bed
            </span>
            {villa.bathrooms > 0 && (
              <span className="inline-flex items-center gap-1.5">
                <Bath className="w-4 h-4 text-[#6B665D] shrink-0" />
                {villa.bathrooms} bath
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <Users className="w-4 h-4 text-[#6B665D] shrink-0" />
              Up to {villa.maxGuests}
            </span>
          </div>

          {/* Amenities */}
          {preview.length > 0 && (
            <div className="mt-3.5 pt-3.5 border-t border-[#EFE8DC] flex flex-wrap items-center gap-x-4 gap-y-2">
              {preview.map((a, i) => (
                <span key={i} className="inline-flex items-center gap-1.5 text-[12.5px] text-[#3B3934]">
                  <AmenityIcon name={a.icon} />
                  <span className="truncate max-w-[160px]">{a.label}</span>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="mt-4 pt-3.5 border-t border-[#EFE8DC] grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => onViewDetails(villa)}
            className="py-2.5 px-3 text-[13px] font-semibold text-[#171916] bg-[#F7F3EA] hover:bg-[#EFE8DA] border border-[#E6DED0] rounded-[8px] transition-colors flex items-center justify-center gap-1.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D8AD57]"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onBookNow(villa)}
            className="py-2.5 px-3 text-[13px] font-semibold text-[#171916] bg-[#E5BF6E] hover:bg-[#D8AD57] active:scale-[0.99] rounded-[8px] transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#092D28]"
          >
            Enquire
          </button>
        </div>
      </div>
    </article>
  );
};
