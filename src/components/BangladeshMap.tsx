import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { DivisionInfo } from '../types/portal';
import { formatNum, Lang, pick } from '../utils/format';
import { Fi } from './Flaticon';

// Real geographic coordinates (lat, lng) for Bangladesh's 8 Divisions
const DIVISION_COORDS: Record<string, [number, number]> = {
  dhaka: [23.8103, 90.4125],
  chattogram: [22.3569, 91.7832],
  rajshahi: [24.3745, 88.6042],
  khulna: [22.8456, 89.5403],
  barishal: [22.701, 90.3535],
  sylhet: [24.8949, 91.8687],
  rangpur: [25.7439, 89.2752],
  mymensingh: [24.7471, 90.4203],
};

// Real district headquarters coordinates for extra map pins
const DISTRICT_POINTS: { id: string; divisionId: string; lat: number; lng: number; bn: string; en: string }[] = [
  { id: 'dist-gazipur', divisionId: 'dhaka', lat: 23.9999, lng: 90.4203, bn: 'গাজীপুর', en: 'Gazipur' },
  { id: 'dist-narayanganj', divisionId: 'dhaka', lat: 23.6238, lng: 90.5, bn: 'নারায়ণগঞ্জ', en: 'Narayanganj' },
  { id: 'dist-tangail', divisionId: 'dhaka', lat: 24.2513, lng: 89.9167, bn: 'টাঙ্গাইল', en: 'Tangail' },
  { id: 'dist-coxsbazar', divisionId: 'chattogram', lat: 21.4272, lng: 92.0058, bn: 'কক্সবাজার', en: 'Cox’s Bazar' },
  { id: 'dist-cumilla', divisionId: 'chattogram', lat: 23.4607, lng: 91.1809, bn: 'কুমিল্লা', en: 'Cumilla' },
  { id: 'dist-bogura', divisionId: 'rajshahi', lat: 24.8465, lng: 89.3773, bn: 'বগুড়া', en: 'Bogura' },
  { id: 'dist-jashore', divisionId: 'khulna', lat: 23.1664, lng: 89.2081, bn: 'যশোর', en: 'Jashore' },
  { id: 'dist-moulvibazar', divisionId: 'sylhet', lat: 24.4829, lng: 91.7774, bn: 'মৌলভীবাজার', en: 'Moulvibazar' },
  { id: 'dist-dinajpur', divisionId: 'rangpur', lat: 25.6217, lng: 88.6354, bn: 'দিনাজপুর', en: 'Dinajpur' },
];

// Iconic National Landmarks & Strategic Hubs
const LANDMARK_POINTS: { id: string; lat: number; lng: number; bn: string; en: string; descBn: string; descEn: string; color: string }[] = [
  { id: 'lm-padma', lat: 23.4557, lng: 90.2625, bn: 'পদ্মা সেতু', en: 'Padma Bridge', descBn: '৬.১৫ কিমি বহুমুখী সেতু', descEn: '6.15 km multipurpose bridge', color: '#0284c7' },
  { id: 'lm-sundarbans', lat: 22.1500, lng: 89.5500, bn: 'সুন্দরবন (UNESCO)', en: 'Sundarbans (UNESCO)', descBn: 'বিশ্বের বৃহত্তম ম্যানগ্রোভ বন', descEn: 'World’s largest mangrove forest', color: '#059669' },
  { id: 'lm-coxs', lat: 21.4272, lng: 91.9700, bn: 'কক্সবাজার সৈকত', en: 'Cox’s Bazar Beach', descBn: '১২০ কিমি প্রাকৃতিক সমুদ্র সৈকত', descEn: '120 km natural sea beach', color: '#d97706' },
  { id: 'lm-ctgport', lat: 22.3095, lng: 91.8012, bn: 'চট্টগ্রাম বন্দর', en: 'Chattogram Port', descBn: 'বাংলাদেশের প্রধান সমুদ্র বন্দর', descEn: 'Principal seaport of Bangladesh', color: '#4f46e5' },
  { id: 'lm-srimangal', lat: 24.3065, lng: 91.7296, bn: 'শ্রীমঙ্গল চা বাগান', en: 'Srimangal Tea Valley', descBn: 'বাংলাদেশের চায়ের রাজধানী', descEn: 'Tea capital of Bangladesh', color: '#16a34a' },
  { id: 'lm-paharpur', lat: 25.0311, lng: 88.9769, bn: 'পাহাড়পুর বৌদ্ধ বিহার', en: 'Paharpur Mahavihara', descBn: 'ইউনেস্কো বিশ্ব ঐতিহ্য (৮ম শতক)', descEn: 'UNESCO Heritage (8th c.)', color: '#b45309' },
];

type BasemapKey = 'standard' | 'satellite' | 'clean';

const TILE_LAYERS: Record<BasemapKey, { url: string; attribution: string; maxZoom: number; labelUrl?: string }> = {
  satellite: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    labelUrl: 'https://services.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
    attribution: '&copy; Esri World Imagery',
    maxZoom: 19,
  },
  standard: {
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; OpenStreetMap',
    maxZoom: 19,
  },
  clean: {
    url: 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
    attribution: '&copy; CARTO &copy; OpenStreetMap',
    maxZoom: 19,
  },
};

const BD_CENTER: [number, number] = [23.685, 90.3563];
const BD_BOUNDS: L.LatLngBoundsExpression = [
  [19.5, 86.5],
  [27.5, 94.0],
];

interface BangladeshMapProps {
  divisions: DivisionInfo[];
  selectedDivId: string;
  onSelectDivision: (id: string) => void;
  onSelectDistrict: (id: string) => void;
  lang: Lang;
}

export const BangladeshMap: React.FC<BangladeshMapProps> = ({
  divisions,
  selectedDivId,
  onSelectDivision,
  onSelectDistrict,
  lang,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const tileRef = useRef<L.TileLayer | null>(null);
  const labelTileRef = useRef<L.TileLayer | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);
  const userMarkerRef = useRef<L.CircleMarker | null>(null);

  const [basemap, setBasemap] = useState<BasemapKey>('satellite');
  const [showDivisions, setShowDivisions] = useState(false);
  const [showDistricts, setShowDistricts] = useState(false);
  const [showLandmarks, setShowLandmarks] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [scrollZoom, setScrollZoom] = useState(true);
  const [cursorCoords, setCursorCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [zoomLevel, setZoomLevel] = useState(7);
  const [locating, setLocating] = useState(false);
  const [locMsg, setLocMsg] = useState<string | null>(null);

  // Initialize Leaflet map once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: BD_CENTER,
      zoom: 7,
      minZoom: 6,
      maxZoom: 19,
      maxBounds: BD_BOUNDS,
      maxBoundsViscosity: 0.75,
      scrollWheelZoom: true,
      zoomControl: false,
      attributionControl: true,
    });

    const initialTile = L.tileLayer(TILE_LAYERS.satellite.url, {
      attribution: TILE_LAYERS.satellite.attribution,
      maxZoom: 19,
      maxNativeZoom: 18,
    }).addTo(map);

    if (TILE_LAYERS.satellite.labelUrl) {
      labelTileRef.current = L.tileLayer(TILE_LAYERS.satellite.labelUrl, {
        maxZoom: 19,
        maxNativeZoom: 18,
        opacity: 0.9,
      }).addTo(map);
    }

    tileRef.current = initialTile;
    layerGroupRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    map.on('mousemove', (e: L.LeafletMouseEvent) => {
      setCursorCoords({ lat: e.latlng.lat, lng: e.latlng.lng });
    });
    map.on('mouseout', () => setCursorCoords(null));
    map.on('zoomend', () => setZoomLevel(map.getZoom()));

    return () => {
      map.remove();
      mapRef.current = null;
      tileRef.current = null;
      labelTileRef.current = null;
      layerGroupRef.current = null;
    };
  }, []);

  // Switch basemap tile layer
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    if (tileRef.current) {
      map.removeLayer(tileRef.current);
    }
    if (labelTileRef.current) {
      map.removeLayer(labelTileRef.current);
      labelTileRef.current = null;
    }
    const cfg = TILE_LAYERS[basemap];
    tileRef.current = L.tileLayer(cfg.url, {
      attribution: cfg.attribution,
      maxZoom: 19,
      maxNativeZoom: 18,
    }).addTo(map);
    if (cfg.labelUrl) {
      labelTileRef.current = L.tileLayer(cfg.labelUrl, {
        maxZoom: 19,
        maxNativeZoom: 18,
        opacity: 0.9,
      }).addTo(map);
    }
  }, [basemap]);

  // Toggle scroll wheel zoom
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    if (scrollZoom) map.scrollWheelZoom.enable();
    else map.scrollWheelZoom.disable();
  }, [scrollZoom]);

  // Invalidate map size when expanded/collapsed
  useEffect(() => {
    const t = setTimeout(() => mapRef.current?.invalidateSize(), 260);
    return () => clearTimeout(t);
  }, [expanded]);

  // Render dynamic layers
  useEffect(() => {
    const map = mapRef.current;
    const group = layerGroupRef.current;
    if (!map || !group) return;

    group.clearLayers();

    if (showDivisions) {
      divisions.forEach((div) => {
        const coords = DIVISION_COORDS[div.id];
        if (!coords) return;
        const isActive = div.id === selectedDivId;
        const name = pick(lang, div.nameBn, div.nameEn);

        L.circle(coords, {
          radius: isActive ? 45000 : 28000,
          color: isActive ? '#EAB308' : div.color,
          weight: isActive ? 3 : 1.5,
          fillColor: div.color,
          fillOpacity: isActive ? 0.34 : 0.14,
          dashArray: isActive ? undefined : '4 4',
        })
          .on('click', () => onSelectDivision(div.id))
          .addTo(group);

        const icon = L.divIcon({
          className: 'bd-div-label-wrapper',
          html: `<div style="
            transform: translate(-50%, -50%);
            background: ${isActive ? '#006A4E' : '#ffffff'};
            color: ${isActive ? '#ffffff' : '#006A4E'};
            border: 2px solid ${isActive ? '#EAB308' : '#006A4E'};
            border-radius: 9999px;
            padding: 3px 10px;
            font-size: 11px;
            font-weight: 700;
            white-space: nowrap;
            box-shadow: ${isActive ? '0 0 0 5px rgba(234,179,8,0.28), 0 6px 14px rgba(0,0,0,0.25)' : '0 4px 10px rgba(0,0,0,0.16)'};
            cursor: pointer;
            transition: transform 0.2s ease;
          ">${name}</div>`,
          iconSize: [0, 0],
        });

        L.marker(coords, { icon })
          .on('click', () => onSelectDivision(div.id))
          .bindPopup(
            `<div style="font-size:12px;line-height:1.5;min-width:168px">
              <strong style="color:#006A4E;font-size:13px">${name} ${pick(lang, 'বিভাগ', 'Division')}</strong><br/>
              ${pick(lang, 'জেলা', 'Districts')}: <b>${formatNum(div.totalDistricts, lang)}</b> · ${pick(lang, 'উপজেলা', 'Upazilas')}: <b>${formatNum(div.totalUpazilas, lang)}</b><br/>
              ${pick(lang, 'ইউনিয়ন', 'Unions')}: <b>${formatNum(div.totalUnions, lang)}</b><br/>
              ${pick(lang, 'মোট অফিস', 'Offices')}: <b>${formatNum(div.totalOffices, lang)}</b>
            </div>`
          )
          .addTo(group);
      });
    }

    if (showDistricts) {
      DISTRICT_POINTS.forEach((pt) => {
        const isInActiveDiv = pt.divisionId === selectedDivId;
        L.circleMarker([pt.lat, pt.lng], {
          radius: isInActiveDiv ? 7 : 4.5,
          color: '#ffffff',
          weight: 2,
          fillColor: isInActiveDiv ? '#F42A41' : '#0f766e',
          fillOpacity: isInActiveDiv ? 0.95 : 0.72,
        })
          .bindTooltip(pick(lang, pt.bn, pt.en), { direction: 'top', offset: [0, -6] })
          .on('click', () => {
            onSelectDivision(pt.divisionId);
            onSelectDistrict(pt.id);
          })
          .addTo(group);
      });
    }

    if (showLandmarks) {
      LANDMARK_POINTS.forEach((lm) => {
        const pin = L.divIcon({
          className: 'bd-div-label-wrapper',
          html: `<div style="
            transform: translate(-50%, -50%);
            width: 14px;
            height: 14px;
            border-radius: 4px;
            rotate: 45deg;
            background: ${lm.color};
            border: 2px solid #ffffff;
            box-shadow: 0 3px 8px rgba(0,0,0,0.3);
            cursor: pointer;
          "></div>`,
          iconSize: [0, 0],
        });

        L.marker([lm.lat, lm.lng], { icon: pin })
          .bindPopup(
            `<div style="font-size:12px;line-height:1.45;min-width:150px">
              <strong style="color:${lm.color}">${pick(lang, lm.bn, lm.en)}</strong><br/>
              <span style="color:#475569">${pick(lang, lm.descBn, lm.descEn)}</span>
            </div>`
          )
          .bindTooltip(pick(lang, lm.bn, lm.en), { direction: 'top', offset: [0, -8] })
          .addTo(group);
      });
    }
  }, [divisions, selectedDivId, lang, showDivisions, showDistricts, showLandmarks, onSelectDivision, onSelectDistrict]);

  // Smoothly pan to selected division
  useEffect(() => {
    const map = mapRef.current;
    const coords = DIVISION_COORDS[selectedDivId];
    if (map && coords) {
      map.flyTo(coords, 8, { duration: 0.7 });
    }
  }, [selectedDivId]);

  const handleResetView = () => mapRef.current?.flyTo(BD_CENTER, 7, { duration: 0.6 });
  const handleZoomIn = () => mapRef.current?.zoomIn();
  const handleZoomOut = () => mapRef.current?.zoomOut();

  const handleLocateMe = () => {
    if (!navigator.geolocation) {
      setLocMsg(pick(lang, 'ব্রাউজার লোকেশন সমর্থন করে না', 'Geolocation not supported'));
      return;
    }
    setLocating(true);
    setLocMsg(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocating(false);
        const { latitude, longitude } = pos.coords;
        const map = mapRef.current;
        if (map) {
          if (userMarkerRef.current) map.removeLayer(userMarkerRef.current);
          userMarkerRef.current = L.circleMarker([latitude, longitude], {
            radius: 9,
            color: '#ffffff',
            weight: 3,
            fillColor: '#2563eb',
            fillOpacity: 1,
          })
            .bindPopup(`<strong>${pick(lang, 'আপনার বর্তমান অবস্থান', 'Your Current Location')}</strong>`)
            .addTo(map)
            .openPopup();
          map.flyTo([latitude, longitude], 10, { duration: 0.8 });
        }
      },
      () => {
        setLocating(false);
        setLocMsg(pick(lang, 'লোকেশন অনুমতি পাওয়া যায়নি', 'Location permission denied'));
      },
      { timeout: 6000 }
    );
  };

  return (
    <div className="space-y-3">
      {/* Top Interactive Map Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-bd-border bg-bd-surface p-2.5 text-xs">
        {/* Basemap Switcher */}
        <div className="flex items-center gap-1 rounded-xl border border-bd-border bg-bd-card p-0.5">
          {[
            { key: 'satellite', icon: 'satellite', bn: 'স্যাটেলাইট', en: 'Satellite' },
            { key: 'standard', icon: 'map-marker', bn: 'মানচিত্র', en: 'Map' },
            { key: 'clean', icon: 'globe', bn: 'মিনিমাল', en: 'Clean' },
          ].map((bm) => (
            <button
              key={bm.key}
              type="button"
              onClick={() => setBasemap(bm.key as BasemapKey)}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition ${
                basemap === bm.key
                  ? 'bg-bd-green text-white shadow-sm'
                  : 'text-bd-muted hover:text-bd-green'
              }`}
            >
              <Fi name={bm.icon} className="text-[11px]" />
              <span>{pick(lang, bm.bn, bm.en)}</span>
            </button>
          ))}
        </div>

        {/* Layer Toggle Chips */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-bd-muted pr-1">
            <Fi name="layers" className="text-bd-green" />
            {pick(lang, 'লেয়ার:', 'Layers:')}
          </span>
          <button
            type="button"
            onClick={() => setShowDivisions((v) => !v)}
            aria-pressed={showDivisions}
            className={`rounded-full px-2.5 py-1 text-[11px] font-bold border transition ${
              showDivisions ? 'border-bd-green bg-bd-green-soft text-bd-green' : 'border-bd-border bg-bd-card text-bd-muted'
            }`}
          >
            {pick(lang, 'বিভাগ (৮)', 'Divisions (8)')}
          </button>
          <button
            type="button"
            onClick={() => setShowDistricts((v) => !v)}
            aria-pressed={showDistricts}
            className={`rounded-full px-2.5 py-1 text-[11px] font-bold border transition ${
              showDistricts ? 'border-bd-red bg-bd-red-soft text-bd-red' : 'border-bd-border bg-bd-card text-bd-muted'
            }`}
          >
            {pick(lang, 'জেলা পিন', 'Districts')}
          </button>
          <button
            type="button"
            onClick={() => setShowLandmarks((v) => !v)}
            aria-pressed={showLandmarks}
            className={`rounded-full px-2.5 py-1 text-[11px] font-bold border transition ${
              showLandmarks ? 'border-amber-500 bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300' : 'border-bd-border bg-bd-card text-bd-muted'
            }`}
          >
            {pick(lang, 'স্থাপনা ও বন্দর', 'Landmarks')}
          </button>
        </div>
      </div>

      {/* Main Leaflet Canvas (isolate traps Leaflet/button z-index inside the map so it never overlaps sticky Header) */}
      <div className={`isolate relative z-0 overflow-hidden rounded-2xl border border-bd-border bg-bd-surface shadow-md ${basemap === 'satellite' ? 'satellite-mode' : ''}`}>
        <div
          ref={containerRef}
          className={`z-0 w-full transition-all duration-300 ${expanded ? 'h-[540px]' : 'h-[370px]'}`}
          aria-label={pick(lang, 'বাংলাদেশের আসল ইন্টারেক্টিভ মানচিত্র', 'Real interactive map of Bangladesh')}
        />

        {/* Floating Right Action Controls — solid high-contrast surface over satellite imagery */}
        <div className="absolute right-3 top-3 z-[400] flex flex-col gap-1.5">
          <button
            type="button"
            onClick={handleZoomIn}
            title={pick(lang, 'জুম ইন', 'Zoom in')}
            aria-label={pick(lang, 'জুম ইন', 'Zoom in')}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-900 shadow-lg transition hover:border-[#006A4E] hover:bg-[#006A4E] hover:text-white dark:border-slate-600 dark:bg-slate-900 dark:text-white dark:hover:bg-[#22B58E] dark:hover:text-slate-950"
          >
            <Fi name="plus" className="text-sm" />
          </button>
          <button
            type="button"
            onClick={handleZoomOut}
            title={pick(lang, 'জুম আউট', 'Zoom out')}
            aria-label={pick(lang, 'জুম আউট', 'Zoom out')}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-900 shadow-lg transition hover:border-[#006A4E] hover:bg-[#006A4E] hover:text-white dark:border-slate-600 dark:bg-slate-900 dark:text-white dark:hover:bg-[#22B58E] dark:hover:text-slate-950"
          >
            <Fi name="minus" className="text-sm" />
          </button>
          <button
            type="button"
            onClick={handleResetView}
            title={pick(lang, 'সম্পূর্ণ বাংলাদেশ', 'Full Bangladesh')}
            aria-label={pick(lang, 'সম্পূর্ণ বাংলাদেশ', 'Full Bangladesh')}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300 bg-white text-[#006A4E] shadow-lg transition hover:border-[#006A4E] hover:bg-[#006A4E] hover:text-white dark:border-slate-600 dark:bg-slate-900 dark:text-[#22B58E] dark:hover:bg-[#22B58E] dark:hover:text-slate-950"
          >
            <Fi name="compass-alt" className="text-sm" />
          </button>
          <button
            type="button"
            onClick={handleLocateMe}
            title={pick(lang, 'আমার অবস্থান', 'My Location')}
            aria-label={pick(lang, 'আমার অবস্থান', 'My Location')}
            className={`flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300 bg-white shadow-lg transition hover:border-sky-600 hover:bg-sky-600 hover:text-white dark:border-slate-600 dark:bg-slate-900 ${
              locating ? 'animate-pulse text-sky-600' : 'text-slate-900 dark:text-white'
            }`}
          >
            <Fi name="target" className="text-sm" />
          </button>
          <button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            title={expanded ? pick(lang, 'ছোট করুন', 'Collapse') : pick(lang, 'বড় করুন', 'Expand')}
            aria-label={expanded ? pick(lang, 'ছোট করুন', 'Collapse') : pick(lang, 'বড় করুন', 'Expand')}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-900 shadow-lg transition hover:border-[#006A4E] hover:bg-[#006A4E] hover:text-white dark:border-slate-600 dark:bg-slate-900 dark:text-white dark:hover:bg-[#22B58E] dark:hover:text-slate-950"
          >
            <Fi name={expanded ? 'compress' : 'expand'} className="text-sm" />
          </button>
          <button
            type="button"
            onClick={() => setScrollZoom((z) => !z)}
            title={scrollZoom ? pick(lang, 'স্ক্রল জুম চালু আছে', 'Scroll zoom ON') : pick(lang, 'স্ক্রল জুম বন্ধ', 'Scroll zoom OFF')}
            aria-pressed={scrollZoom}
            className={`flex h-10 w-10 items-center justify-center rounded-xl border shadow-lg transition ${
              scrollZoom
                ? 'border-[#006A4E] bg-[#006A4E] text-white dark:border-[#22B58E] dark:bg-[#22B58E] dark:text-slate-950'
                : 'border-slate-300 bg-white text-slate-600 hover:text-[#006A4E] dark:border-slate-600 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            <Fi name="cursor" className="text-sm" />
          </button>
        </div>

        {/* Bottom-Left Live Status HUD — solid high-contrast pill */}
        <div className="pointer-events-none absolute bottom-3 left-3 z-[400] flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3 py-1.5 text-[11px] font-bold text-slate-900 shadow-lg tabular-nums dark:border-slate-600 dark:bg-slate-900 dark:text-white">
            <Fi name="location-arrow" className="text-[11px] text-[#006A4E] dark:text-[#22B58E]" />
            {cursorCoords
              ? `${cursorCoords.lat.toFixed(3)}°N, ${cursorCoords.lng.toFixed(3)}°E`
              : pick(lang, 'বাংলাদেশ · জুম', 'BD · Zoom')}{' '}
            · Z{formatNum(zoomLevel, lang)}
          </span>
          {locMsg && (
            <span className="rounded-full bg-[#e6273e] px-3 py-1 text-[11px] font-bold text-white shadow-lg">
              {locMsg}
            </span>
          )}
        </div>
      </div>

      {/* Division Quick-Jump Pills */}
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-[11px] font-bold text-bd-muted pr-1">
          {pick(lang, 'দ্রুত যান:', 'Fly to:')}
        </span>
        {divisions.map((div) => {
          const isActive = div.id === selectedDivId;
          return (
            <button
              key={div.id}
              type="button"
              onClick={() => onSelectDivision(div.id)}
              className={`rounded-full px-3 py-1 text-[11px] font-bold transition ${
                isActive
                  ? 'bg-bd-green text-white shadow-sm'
                  : 'border border-bd-border bg-bd-surface text-bd-text hover:border-bd-green hover:bg-bd-green-soft'
              }`}
            >
              {pick(lang, div.nameBn, div.nameEn)}
            </button>
          );
        })}
      </div>
    </div>
  );
};
