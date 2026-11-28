import React, { useState } from 'react';
import { Compass } from 'lucide-react';
import { MediaVariant } from '../types';

interface VisualMediaProps {
  media: MediaVariant;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  zoomOnHover?: boolean;
}

const PALETTES = {
  ocean: {
    bg: 'from-[#0B3954] via-[#0F5E78] to-[#14B8A6]',
    accent: '#38BDF8',
    stroke: '#BAE6FD',
  },
  emerald: {
    bg: 'from-[#064E3B] via-[#0F766E] to-[#115E59]',
    accent: '#34D399',
    stroke: '#A7F3D0',
  },
  sunset: {
    bg: 'from-[#431407] via-[#9A3412] to-[#EA580C]',
    accent: '#FDBA74',
    stroke: '#FED7AA',
  },
  sand: {
    bg: 'from-[#44403C] via-[#78716C] to-[#A8A29E]',
    accent: '#FDE68A',
    stroke: '#FEF3C7',
  },
  spice: {
    bg: 'from-[#450A0A] via-[#991B1B] to-[#C2410C]',
    accent: '#FCA5A5',
    stroke: '#FECACA',
  },
};

const EditorialPlate: React.FC<{
  media: Extract<MediaVariant, { type: 'plate' }>;
  className?: string;
  zoomOnHover?: boolean;
}> = ({ media, className = '', zoomOnHover }) => {
  const palette = PALETTES[media.palette];

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-gradient-to-br ${palette.bg} text-white select-none ${className}`}
      role="img"
      aria-label={media.label}
    >
      <div
        className={`absolute inset-0 transition-transform duration-700 ease-out ${
          zoomOnHover ? 'group-hover:scale-105' : ''
        }`}
      >
        <svg
          viewBox="0 0 400 300"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full opacity-45"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`grad-${media.motif}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={palette.accent} stopOpacity="0.45" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.06" />
            </linearGradient>
          </defs>
          {media.motif === 'waterfall' && (
            <>
              <path d="M0 240 Q100 200 200 230 T400 210 L400 300 L0 300 Z" fill="url(#grad-waterfall)" />
              <path d="M165 0 L155 240 M185 0 L180 250 M210 0 L215 245 M230 0 L240 235" stroke={palette.stroke} strokeWidth="2.5" strokeDasharray="10 6" opacity="0.7" />
              <ellipse cx="200" cy="248" rx="110" ry="18" fill="none" stroke={palette.stroke} strokeWidth="1.5" opacity="0.55" />
              <ellipse cx="200" cy="252" rx="68" ry="10" fill="none" stroke={palette.stroke} strokeWidth="1.5" opacity="0.8" />
            </>
          )}
          {(media.motif === 'bay' || media.motif === 'surf' || media.motif === 'island') && (
            <>
              <path d="M0 190 Q90 155 190 185 T400 175 L400 300 L0 300 Z" fill="url(#grad-bay)" />
              <path d="M0 215 Q110 185 215 210 T400 200" fill="none" stroke={palette.stroke} strokeWidth="1.8" opacity="0.7" />
              <path d="M0 240 Q130 215 240 235 T400 228" fill="none" stroke={palette.stroke} strokeWidth="1.4" opacity="0.5" />
              <circle cx="305" cy="78" r="34" fill="none" stroke={palette.stroke} strokeWidth="1.2" opacity="0.45" />
              <circle cx="305" cy="78" r="18" fill={palette.accent} opacity="0.28" />
            </>
          )}
          {(media.motif === 'savanna' || media.motif === 'activity-camp' || media.motif === 'activity-para') && (
            <>
              <path d="M0 220 L95 140 L175 185 L275 105 L400 195 L400 300 L0 300 Z" fill="url(#grad-savanna)" />
              <path d="M0 245 Q120 205 240 230 T400 215" fill="none" stroke={palette.stroke} strokeWidth="1.5" opacity="0.65" />
              <path d="M40 265 Q160 225 280 250 T400 240" fill="none" stroke={palette.stroke} strokeWidth="1.2" opacity="0.4" />
            </>
          )}
          {(media.motif.startsWith('culinary') || media.motif.startsWith('culture') || media.motif === 'activity-dive') && (
            <>
              <circle cx="200" cy="145" r="95" fill="none" stroke={palette.stroke} strokeWidth="1.2" opacity="0.35" />
              <circle cx="200" cy="145" r="68" fill="none" stroke={palette.stroke} strokeWidth="1.2" strokeDasharray="6 6" opacity="0.55" />
              <path d="M80 245 L200 185 L320 245" fill="none" stroke={palette.stroke} strokeWidth="1.4" opacity="0.45" />
              <circle cx="200" cy="145" r="32" fill={palette.accent} opacity="0.22" />
            </>
          )}
        </svg>
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
      <div className="relative z-10 flex flex-col justify-end h-full p-5">
        {media.subtitle && (
          <span className="font-mono-tabular text-[11px] tracking-wider text-white/80 mb-1">
            {media.subtitle}
          </span>
        )}
        <span className="font-display text-xl sm:text-2xl font-semibold text-white leading-tight">
          {media.label}
        </span>
      </div>
    </div>
  );
};

export const VisualMedia: React.FC<VisualMediaProps> = ({
  media,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  zoomOnHover = true,
}) => {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (media.type === 'plate') {
    return <EditorialPlate media={media} className={className} zoomOnHover={zoomOnHover} />;
  }

  if (failed) {
    return (
      <div
        className={`relative w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0B3954] to-[#0F766E] text-white p-6 text-center ${className}`}
      >
        <Compass className="w-8 h-8 mb-2 opacity-80" aria-hidden="true" />
        <span className="font-display text-lg font-medium">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full overflow-hidden bg-[#E5E0D5] dark:bg-[#122738] ${className}`}>
      {!loaded && (
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#EAE5DA] via-[#F4F1EA] to-[#EAE5DA] dark:from-[#0D1E2C] dark:via-[#163044] dark:to-[#0D1E2C] animate-pulse"
          aria-hidden="true"
        />
      )}
      <img
        src={media.src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        style={media.objectPosition ? { objectPosition: media.objectPosition } : undefined}
        className={`w-full h-full object-cover transition-all duration-700 ease-out ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${zoomOnHover ? 'group-hover:scale-105' : ''} ${imgClassName}`}
      />
    </div>
  );
};
