import React, { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import { Compass, ExternalLink, MapPin, Minus, Plus, RotateCcw, Search, ArrowRight } from 'lucide-react';
import { useApp, useSeoMeta } from '../context/AppContext';
import { DESTINATIONS } from '../data/destinations';
import { Destination, DestinationCategory } from '../types';
import { Breadcrumb } from '../components/Breadcrumb';
import { VisualMedia } from '../components/VisualMedia';

const LOMBOK_CENTER: [number, number] = [-8.62, 116.30];
const DEFAULT_ZOOM = 10;

const CATEGORIES: ('Semua' | DestinationCategory)[] = [
  'Semua',
  'Pantai',
  'Gunung',
  'Air Terjun',
  'Gili & Pulau',
  'Budaya',
  'Hidden Gems',
  'Petualangan',
];

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export const ExploreMapPage: React.FC = () => {
  const { language, t, navigate, searchParams } = useApp();
  useSeoMeta(t.explore.title, t.explore.subtitle);

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'Semua' | DestinationCategory>('Semua');
  const [selectedId, setSelectedId] = useState<string>(DESTINATIONS[0].id);

  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);

  const filteredDestinations = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DESTINATIONS.filter((d) => {
      const catMatch = category === 'Semua' || d.category === category;
      const qMatch =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.region.toLowerCase().includes(q) ||
        d.locationLabel[language].toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [query, category, language]);

  const selectedDestination: Destination | undefined = useMemo(() => {
    return (
      filteredDestinations.find((d) => d.id === selectedId) ||
      filteredDestinations[0] ||
      DESTINATIONS[0]
    );
  }, [filteredDestinations, selectedId]);

  useEffect(() => {
    const focusSlug = searchParams.get('focus');
    if (focusSlug) {
      const target = DESTINATIONS.find((d) => d.slug === focusSlug);
      if (target) setSelectedId(target.id);
    }
  }, [searchParams]);

  // Initialize Leaflet Map once
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: LOMBOK_CENTER,
      zoom: DEFAULT_ZOOM,
      zoomControl: false,
      attributionControl: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);

    const layerGroup = L.layerGroup().addTo(map);
    mapRef.current = map;
    markersLayerRef.current = layerGroup;

    // Ensure proper tile sizing after layout mount
    const timer = window.setTimeout(() => map.invalidateSize(), 200);

    return () => {
      window.clearTimeout(timer);
      map.remove();
      mapRef.current = null;
      markersLayerRef.current = null;
    };
  }, []);

  // Render markers whenever filteredDestinations or selectedId or language changes
  useEffect(() => {
    const map = mapRef.current;
    const layer = markersLayerRef.current;
    if (!map || !layer) return;

    layer.clearLayers();

    filteredDestinations.forEach((dest) => {
      const isSelected = selectedDestination?.id === dest.id;
      const icon = L.divIcon({
        className: 'custom-lombok-marker',
        html: `<div style="
          width: ${isSelected ? '34px' : '26px'};
          height: ${isSelected ? '34px' : '26px'};
          border-radius: 9999px;
          background: ${isSelected ? '#EA580C' : '#0B3954'};
          border: 3px solid #ffffff;
          box-shadow: 0 6px 16px rgba(7,19,29,0.35);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          font-size: 11px;
          font-weight: 700;
          cursor: pointer;
          transition: transform 0.2s ease;
        ">●</div>`,
        iconSize: isSelected ? [34, 34] : [26, 26],
        iconAnchor: isSelected ? [17, 17] : [13, 13],
      });

      const marker = L.marker(dest.coordinates, { icon });

      const popupHtml = `
        <div style="padding:14px; max-width:250px;">
          <div style="font-size:11px; color:#64748b; margin-bottom:4px;">${escapeHtml(dest.category)} · ${escapeHtml(dest.region)}</div>
          <div style="font-family:'Playfair Display',Georgia,serif; font-size:16px; font-weight:700; margin-bottom:6px;">${escapeHtml(dest.name)}</div>
          <div style="font-size:12px; line-height:1.45; opacity:0.85; margin-bottom:10px;">${escapeHtml(dest.shortDesc[language])}</div>
          <div style="display:flex; gap:8px; align-items:center;">
            <button data-detail-slug="${escapeHtml(dest.slug)}" style="background:#EA580C; color:#fff; border:none; border-radius:8px; padding:6px 10px; font-size:12px; font-weight:600; cursor:pointer;">${escapeHtml(t.actions.exploreDetail)}</button>
            <a href="https://www.google.com/maps/search/?api=1&query=${dest.coordinates[0]},${dest.coordinates[1]}" target="_blank" rel="noopener noreferrer" style="font-size:12px; font-weight:600; color:#0F766E; text-decoration:underline;">Google Maps</a>
          </div>
        </div>
      `;

      marker.bindPopup(popupHtml);
      marker.on('click', () => {
        setSelectedId(dest.id);
      });
      marker.on('popupopen', (e) => {
        const popupEl = e.popup.getElement();
        const btn = popupEl?.querySelector('[data-detail-slug]');
        if (btn) {
          btn.addEventListener('click', () => {
            navigate(`/destinations/${dest.slug}`);
          });
        }
      });

      marker.addTo(layer);

      if (isSelected) {
        marker.openPopup();
      }
    });
  }, [filteredDestinations, selectedDestination, language, t.actions.exploreDetail, navigate]);

  const handleSelectDestination = (dest: Destination) => {
    setSelectedId(dest.id);
    mapRef.current?.flyTo(dest.coordinates, 12, { duration: 0.75 });
  };

  const handleZoomIn = () => mapRef.current?.zoomIn();
  const handleZoomOut = () => mapRef.current?.zoomOut();
  const handleResetView = () => mapRef.current?.flyTo(LOMBOK_CENTER, DEFAULT_ZOOM, { duration: 0.6 });

  return (
    <div className="pt-24 pb-20 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
      <Breadcrumb items={[{ label: t.nav.home, path: '/' }, { label: t.nav.explore }]} />

      <header className="mt-6 mb-8 max-w-3xl space-y-2">
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#0D2235] dark:text-white leading-tight text-balance">
          {t.explore.title}
        </h1>
        <p className="text-base text-[#4B6073] dark:text-[#9CB3C6]">
          {t.explore.subtitle}
        </p>
      </header>

      {/* Filter Bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Map category filter">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                category === cat
                  ? 'bg-[#0B3954] dark:bg-[#EA580C] text-white'
                  : 'bg-white dark:bg-[#0D1E2C] text-[#4B6073] dark:text-[#9CB3C6] border border-[#E5E0D5] dark:border-[#1E3A52] hover:text-[#0D2235] dark:hover:text-white'
              }`}
            >
              {cat === 'Semua' ? t.destinations.allCategories : cat}
            </button>
          ))}
        </div>

        <p className="font-mono-tabular text-xs text-[#4B6073] dark:text-[#9CB3C6]">
          {filteredDestinations.length} {t.explore.locationsFound}
        </p>
      </div>

      {/* Interactive Split: Sidebar List + Leaflet Map */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left List */}
        <div className="lg:col-span-4 flex flex-col rounded-2xl border border-[#E5E0D5] dark:border-[#1E3A52] bg-white dark:bg-[#0D1E2C] overflow-hidden max-h-[620px]">
          <div className="p-4 border-b border-[#E5E0D5] dark:border-[#1E3A52]">
            <div className="relative">
              <Search className="w-4 h-4 text-[#4B6073] dark:text-[#9CB3C6] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.explore.searchPlaceholder}
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#FAFAF7] dark:bg-[#07131D] border border-[#E5E0D5] dark:border-[#1E3A52] text-sm text-[#0D2235] dark:text-white focus:outline-none focus:border-[#EA580C]"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-[#E5E0D5]/70 dark:divide-[#1E3A52]/70">
            {filteredDestinations.length === 0 ? (
              <div className="p-8 text-center text-sm text-[#4B6073] dark:text-[#9CB3C6]">
                {t.destinations.emptyTitle}
              </div>
            ) : (
              filteredDestinations.map((dest) => {
                const active = selectedDestination?.id === dest.id;
                return (
                  <button
                    key={dest.id}
                    type="button"
                    onClick={() => handleSelectDestination(dest)}
                    className={`w-full p-4 text-left transition-colors flex items-start gap-3 ${
                      active
                        ? 'bg-[#EA580C]/10 dark:bg-[#EA580C]/15'
                        : 'hover:bg-[#F2EFE9]/70 dark:hover:bg-[#122738]'
                    }`}
                  >
                    <MapPin
                      className={`w-4 h-4 shrink-0 mt-1 ${
                        active ? 'text-[#EA580C]' : 'text-[#0F766E] dark:text-[#14B8A6]'
                      }`}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-[#0D2235] dark:text-white truncate">
                        {dest.name}
                      </p>
                      <p className="text-xs text-[#4B6073] dark:text-[#9CB3C6] mt-0.5">
                        {dest.category} · {dest.region}
                      </p>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right Interactive Map + Selected Info Card */}
        <div className="lg:col-span-8 flex flex-col gap-5">
          <div className="relative h-[440px] sm:h-[520px] rounded-2xl overflow-hidden border border-[#E5E0D5] dark:border-[#1E3A52]">
            <div ref={mapContainerRef} className="w-full h-full z-0" aria-label="Interactive map of Lombok" />

            {/* Custom Map Controls */}
            <div className="absolute top-4 right-4 z-[400] flex flex-col gap-1.5">
              <button
                type="button"
                onClick={handleZoomIn}
                aria-label={t.explore.zoomIn}
                title={t.explore.zoomIn}
                className="h-10 w-10 inline-flex items-center justify-center rounded-xl bg-white/95 dark:bg-[#0D1E2C]/95 text-[#0D2235] dark:text-white border border-[#E5E0D5] dark:border-[#1E3A52] shadow-md hover:border-[#EA580C]"
              >
                <Plus className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleZoomOut}
                aria-label={t.explore.zoomOut}
                title={t.explore.zoomOut}
                className="h-10 w-10 inline-flex items-center justify-center rounded-xl bg-white/95 dark:bg-[#0D1E2C]/95 text-[#0D2235] dark:text-white border border-[#E5E0D5] dark:border-[#1E3A52] shadow-md hover:border-[#EA580C]"
              >
                <Minus className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleResetView}
                aria-label={t.explore.resetView}
                title={t.explore.resetView}
                className="h-10 w-10 inline-flex items-center justify-center rounded-xl bg-white/95 dark:bg-[#0D1E2C]/95 text-[#0D2235] dark:text-white border border-[#E5E0D5] dark:border-[#1E3A52] shadow-md hover:border-[#EA580C]"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Selected Destination Summary Strip */}
          {selectedDestination && (
            <div className="p-5 rounded-2xl bg-white dark:bg-[#0D1E2C] border border-[#E5E0D5] dark:border-[#1E3A52] flex flex-col sm:flex-row gap-5 items-stretch">
              <div className="sm:w-44 aspect-[4/3] sm:aspect-auto rounded-xl overflow-hidden shrink-0">
                <VisualMedia media={selectedDestination.coverMedia} alt={selectedDestination.name} zoomOnHover={false} />
              </div>

              <div className="flex-1 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs text-[#4B6073] dark:text-[#9CB3C6]">
                      {selectedDestination.category} · {selectedDestination.locationLabel[language]}
                    </p>
                    <span className="font-mono-tabular text-xs text-[#4B6073] dark:text-[#9CB3C6]">
                      {selectedDestination.coordinates[0].toFixed(4)}° S, {selectedDestination.coordinates[1].toFixed(4)}° E
                    </span>
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[#0D2235] dark:text-white mt-1">
                    {selectedDestination.name}
                  </h2>
                  <p className="text-sm text-[#4B6073] dark:text-[#9CB3C6] mt-1.5 leading-relaxed">
                    {selectedDestination.shortDesc[language]}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => navigate(`/destinations/${selectedDestination.slug}`)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B3954] dark:bg-[#EA580C] text-white text-xs sm:text-sm font-semibold hover:opacity-90 transition-opacity"
                  >
                    <span>{t.actions.exploreDetail}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${selectedDestination.coordinates[0]},${selectedDestination.coordinates[1]}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#E5E0D5] dark:border-[#1E3A52] text-xs sm:text-sm font-medium text-[#0D2235] dark:text-white hover:bg-[#F2EFE9] dark:hover:bg-[#122738]"
                  >
                    <Compass className="w-4 h-4 text-[#0F766E] dark:text-[#14B8A6]" />
                    <span>{t.actions.openGoogleMaps}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
