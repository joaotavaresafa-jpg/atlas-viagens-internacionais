import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as maplibregl from 'maplibre-gl';
import maplibreWorkerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';
import type { MapMouseEvent, StyleSpecification } from 'maplibre-gl';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  Plus,
  Globe2,
  Map as MapIcon,
  Eye,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  Play,
  Pause,
  Lightbulb,
  Trash2,
  X,
  Clock,
  Check,
  Box,
  RotateCw,
  MapPinned,
} from 'lucide-react';
import {
  Destination,
  HotelOption,
  ItineraryStop,
  PeriodOfDay,
  StopCategory,
} from '../types/travel';
import { formatBRL } from '../utils/budget';
import { VERIFIED_IMAGES } from '../data/constants';

// Critical fix for MapLibre GL v6 + Vite bundler: explicitly register standalone Web Worker URL
maplibregl.setWorkerUrl(maplibreWorkerUrl);

export const CATEGORY_META: Record<
  StopCategory,
  { label: string; color: string; bgBadge: string }
> = {
  hotel: {
    label: 'Hospedagem',
    color: '#151F46',
    bgBadge: 'bg-[#151F46]/10 text-[#151F46] border-[#151F46]/20',
  },
  atracao: {
    label: 'Experiência',
    color: '#C5A059',
    bgBadge: 'bg-[#C5A059]/15 text-[#7D6022] border-[#C5A059]/35',
  },
  restaurante: {
    label: 'Gastronomia',
    color: '#B85D3B',
    bgBadge: 'bg-[#B85D3B]/15 text-[#9A4627] border-[#B85D3B]/30',
  },
  transporte: {
    label: 'Logística',
    color: '#3D6B58',
    bgBadge: 'bg-[#3D6B58]/15 text-[#2C5242] border-[#3D6B58]/30',
  },
};

function haversineKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

const SATELLITE_3D_STYLE: StyleSpecification = {
  version: 8,
  sources: {
    esriSat: {
      type: 'raster',
      tiles: [
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      ],
      tileSize: 256,
      maxzoom: 15,
      attribution: 'Imagery &copy; Esri, Maxar',
    },
    cartoLabels: {
      type: 'raster',
      tiles: [
        'https://a.basemaps.cartocdn.com/rastertiles/voyager_only_labels/{z}/{x}/{y}@2x.png',
        'https://b.basemaps.cartocdn.com/rastertiles/voyager_only_labels/{z}/{x}/{y}@2x.png',
      ],
      tileSize: 256,
      maxzoom: 19,
    },
    terrainSource: {
      type: 'raster-dem',
      tiles: [
        'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png',
      ],
      encoding: 'terrarium',
      tileSize: 256,
      maxzoom: 14,
    },
  },
  layers: [
    {
      id: 'esri-satellite-layer',
      type: 'raster',
      source: 'esriSat',
      minzoom: 0,
      maxzoom: 22,
    },
    {
      id: 'carto-labels-layer',
      type: 'raster',
      source: 'cartoLabels',
      minzoom: 0,
      maxzoom: 22,
    },
  ],
  terrain: {
    source: 'terrainSource',
    exaggeration: 1.35,
  },
};

const OPENFREEMAP_3D_URL = 'https://tiles.openfreemap.org/styles/liberty';

function attachTerrainAndRoute(
  map: maplibregl.Map,
  coordsLngLat: [number, number][],
  is3DEnabled: boolean,
  isSatellite: boolean
) {
  try {
    if (!map.getSource('terrainSource')) {
      map.addSource('terrainSource', {
        type: 'raster-dem',
        tiles: [
          'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png',
        ],
        encoding: 'terrarium',
        tileSize: 256,
        maxzoom: 14,
      });
    }

    map.setTerrain(
      is3DEnabled ? { source: 'terrainSource', exaggeration: 1.3 } : null
    );

    const geojsonData: GeoJSON.Feature<GeoJSON.LineString> = {
      type: 'Feature',
      properties: {},
      geometry: {
        type: 'LineString',
        coordinates: coordsLngLat,
      },
    };

    const existing = map.getSource('route-line') as
      | maplibregl.GeoJSONSource
      | undefined;
    if (existing) {
      existing.setData(geojsonData);
    } else {
      map.addSource('route-line', {
        type: 'geojson',
        data: geojsonData,
      });

      map.addLayer({
        id: 'route-line-casing',
        type: 'line',
        source: 'route-line',
        layout: {
          'line-join': 'round',
          'line-cap': 'round',
        },
        paint: {
          'line-color': isSatellite ? '#14171F' : '#FFFFFF',
          'line-width': 7,
          'line-opacity': 0.75,
        },
      });

      map.addLayer({
        id: 'route-line-core',
        type: 'line',
        source: 'route-line',
        layout: {
          'line-join': 'round',
          'line-cap': 'round',
        },
        paint: {
          'line-color': isSatellite ? '#E5CFA0' : '#151F46',
          'line-width': 3.5,
          'line-dasharray': [2, 1.5],
        },
      });
    }
  } catch {
    // Style still transitioning; next idle event will sync cleanly
  }
}

interface InteractiveRouteMapProps {
  destination: Destination;
  selectedHotel: HotelOption;
  visibleStops: ItineraryStop[];
  disabledStopIds: string[];
  selectedStop: ItineraryStop | null;
  selectedDayFilter: number | 'ALL';
  isAutoPlaying: boolean;
  onToggleAutoPlay: () => void;
  onPrevStop: () => void;
  onNextStop: () => void;
  onSelectStop: (stop: ItineraryStop | null) => void;
  onToggleStopEnabled: (stopId: string) => void;
  onAddCustomStop: (newStop: Omit<ItineraryStop, 'id' | 'orderInDay'>) => void;
  onDeleteCustomStop: (stopId: string) => void;
}

export const InteractiveRouteMap: React.FC<InteractiveRouteMapProps> = ({
  destination,
  selectedHotel,
  visibleStops,
  disabledStopIds,
  selectedStop,
  selectedDayFilter,
  isAutoPlaying,
  onToggleAutoPlay,
  onPrevStop,
  onNextStop,
  onSelectStop,
  onToggleStopEnabled,
  onAddCustomStop,
  onDeleteCustomStop,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markersRef = useRef<maplibregl.Marker[]>([]);
  const orbitFrameRef = useRef<number | null>(null);
  const isAddingModeRef = useRef<boolean>(false);
  const appliedStyleRef = useRef<'vector3d' | 'satellite3d'>('vector3d');
  const latestRouteRef = useRef<[number, number][]>([]);
  const latest3DRef = useRef<boolean>(true);

  const [mapMode, setMapMode] = useState<
    'vector3d' | 'satellite3d' | 'googleEmbed'
  >('vector3d');
  const [is3DPitch, setIs3DPitch] = useState(true);
  const [isOrbiting, setIsOrbiting] = useState(false);
  const [mobileSheetExpanded, setMobileSheetExpanded] = useState(false);
  const [showTip, setShowTip] = useState(false);
  const [isAddingMode, setIsAddingMode] = useState(false);
  const [pendingCoords, setPendingCoords] = useState<{
    lat: number;
    lng: number;
  } | null>(null);

  // Custom point form state
  const [customName, setCustomName] = useState('');
  const [customDay, setCustomDay] = useState<number>(1);
  const [customPeriod, setCustomPeriod] = useState<PeriodOfDay>('Tarde');
  const [customCategory, setCustomCategory] = useState<StopCategory>('atracao');
  const [customCost, setCustomCost] = useState<string>('150');
  const [customPayment, setCustomPayment] = useState<'avista' | 'parcelavel'>(
    'avista'
  );
  const [customNoteOrLink, setCustomNoteOrLink] = useState('');

  useEffect(() => {
    isAddingModeRef.current = isAddingMode;
  }, [isAddingMode]);

  useEffect(() => {
    latest3DRef.current = is3DPitch;
  }, [is3DPitch]);

  useEffect(() => {
    setShowTip(false);
  }, [selectedStop?.id]);

  const disabledSet = useMemo(
    () => new Set(disabledStopIds),
    [disabledStopIds]
  );

  const routeCoordsLngLat = useMemo(() => {
    return visibleStops
      .filter((s) => !disabledSet.has(s.id))
      .sort((a, b) =>
        a.day !== b.day ? a.day - b.day : a.orderInDay - b.orderInDay
      )
      .map((s) => [s.lng, s.lat] as [number, number]);
  }, [disabledSet, visibleStops]);

  useEffect(() => {
    latestRouteRef.current = routeCoordsLngLat;
  }, [routeCoordsLngLat]);

  // 1. Initialize MapLibre GL WebGL instance ONCE cleanly
  useEffect(() => {
    if (!containerRef.current) return;

    const initialCenter: [number, number] = selectedStop
      ? [selectedStop.lng, selectedStop.lat]
      : [destination.mapCenter[1], destination.mapCenter[0]];

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: OPENFREEMAP_3D_URL,
      center: initialCenter,
      zoom: selectedStop ? 15.1 : destination.mapZoom,
      pitch: 56,
      bearing: -15,
      maxPitch: 78,
      attributionControl: false,
    });

    map.addControl(
      new maplibregl.NavigationControl({
        visualizePitch: true,
        showCompass: true,
        showZoom: true,
      }),
      'top-right'
    );

    map.addControl(
      new maplibregl.AttributionControl({ compact: true }),
      'bottom-right'
    );

    map.on('styleimagemissing', (e) => {
      if (!map.hasImage(e.id)) {
        map.addImage(e.id, {
          width: 1,
          height: 1,
          data: new Uint8Array([0, 0, 0, 0]),
        });
      }
    });

    map.on('load', () => {
      attachTerrainAndRoute(
        map,
        latestRouteRef.current,
        latest3DRef.current,
        appliedStyleRef.current === 'satellite3d'
      );
    });

    map.on('click', (e: MapMouseEvent) => {
      if (isAddingModeRef.current) {
        setPendingCoords({
          lat: Number(e.lngLat.lat.toFixed(5)),
          lng: Number(e.lngLat.lng.toFixed(5)),
        });
      }
    });

    const ro = new ResizeObserver(() => {
      map.resize();
    });
    ro.observe(containerRef.current);

    mapRef.current = map;

    return () => {
      if (orbitFrameRef.current) cancelAnimationFrame(orbitFrameRef.current);
      ro.disconnect();
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // 2. Switch style ONLY when user actually toggles between Vector 3D and Satellite 3D
  useEffect(() => {
    const map = mapRef.current;
    if (!map || mapMode === 'googleEmbed') return;
    if (appliedStyleRef.current === mapMode) {
      map.resize();
      return;
    }

    appliedStyleRef.current = mapMode;
    const nextStyle =
      mapMode === 'satellite3d' ? SATELLITE_3D_STYLE : OPENFREEMAP_3D_URL;

    map.setStyle(nextStyle);
    map.once('idle', () => {
      attachTerrainAndRoute(
        map,
        latestRouteRef.current,
        latest3DRef.current,
        mapMode === 'satellite3d'
      );
    });
  }, [mapMode]);

  // 3. Update Route & Terrain dynamically
  useEffect(() => {
    const map = mapRef.current;
    if (!map || mapMode === 'googleEmbed') return;

    if (map.isStyleLoaded()) {
      attachTerrainAndRoute(
        map,
        routeCoordsLngLat,
        is3DPitch,
        mapMode === 'satellite3d'
      );
    } else {
      map.once('idle', () => {
        attachTerrainAndRoute(
          map,
          routeCoordsLngLat,
          is3DPitch,
          mapMode === 'satellite3d'
        );
      });
    }
  }, [is3DPitch, mapMode, routeCoordsLngLat]);

  // 4. Sync Photo-Avatar Pins
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    for (const m of markersRef.current) {
      m.remove();
    }
    markersRef.current = [];

    // Hotel Base Pin
    const hotelEl = document.createElement('div');
    hotelEl.style.cssText = `
      width: 42px; height: 42px; border-radius: 9999px;
      border: 3px solid #151F46; background: #151F46;
      box-shadow: 0 8px 20px rgba(0,0,0,0.38); cursor: pointer;
      position: relative;
    `;
    hotelEl.title = `Hospedagem: ${selectedHotel.name}`;
    hotelEl.innerHTML = `
      <img src="${selectedHotel.imageUrl}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:9999px;" />
      <span style="position:absolute;bottom:-4px;right:-4px;width:19px;height:19px;border-radius:9999px;background:#151F46;color:#E5CFA0;border:2px solid #FAF8F5;font-family:'JetBrains Mono',monospace;font-size:9px;font-weight:700;display:flex;align-items:center;justify-content:center;">H</span>
    `;
    const hotelMarker = new maplibregl.Marker({ element: hotelEl })
      .setLngLat([selectedHotel.lng, selectedHotel.lat])
      .addTo(map);
    markersRef.current.push(hotelMarker);

    // Stop Photo Pins
    for (const stop of visibleStops) {
      const isSelected = selectedStop?.id === stop.id;
      const isDisabled = disabledSet.has(stop.id);
      const meta = CATEGORY_META[stop.category];
      const size = isSelected ? 56 : 44;
      const label =
        selectedDayFilter === 'ALL'
          ? `${stop.day}.${stop.orderInDay}`
          : `${stop.orderInDay}`;

      const el = document.createElement('button');
      el.type = 'button';
      el.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        padding: 0;
        border-radius: 9999px;
        border: 3px solid ${isSelected ? '#FAF8F5' : meta.color};
        box-shadow: ${
          isSelected
            ? '0 0 0 5px rgba(197,160,89,0.65), 0 12px 24px rgba(0,0,0,0.5)'
            : '0 6px 16px rgba(0,0,0,0.35)'
        };
        background: #151F46;
        opacity: ${isDisabled ? '0.42' : '1'};
        cursor: pointer;
        position: relative;
        z-index: ${isSelected ? '30' : '10'};
      `;
      el.innerHTML = `
        <img src="${stop.imageUrl}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:9999px;display:block;" />
        <span style="
          position:absolute;
          bottom:-4px;
          right:-4px;
          min-width:20px;
          height:20px;
          padding:0 4px;
          border-radius:9999px;
          background:${meta.color};
          color:#FFFFFF;
          border:2px solid #FAF8F5;
          font-family:'JetBrains Mono',monospace;
          font-size:10px;
          font-weight:700;
          display:flex;
          align-items:center;
          justify-content:center;
        ">${label}</span>
      `;

      el.addEventListener('click', (ev) => {
        ev.stopPropagation();
        setIsOrbiting(false);
        onSelectStop(stop);
      });

      const marker = new maplibregl.Marker({ element: el })
        .setLngLat([stop.lng, stop.lat])
        .addTo(map);

      markersRef.current.push(marker);
    }
  }, [
    disabledSet,
    onSelectStop,
    selectedDayFilter,
    selectedHotel,
    selectedStop?.id,
    visibleStops,
  ]);

  // 5. Cinematic 3D FlyTo
  useEffect(() => {
    const map = mapRef.current;
    if (!map || mapMode === 'googleEmbed') return;

    setIsOrbiting(false);

    if (selectedStop) {
      map.flyTo({
        center: [selectedStop.lng, selectedStop.lat],
        zoom: 15.2,
        pitch: is3DPitch ? 56 : 0,
        bearing: -16 + (selectedStop.orderInDay % 3) * 18,
        duration: 1400,
        essential: true,
      });
    } else if (selectedDayFilter !== 'ALL' && visibleStops.length > 0) {
      map.flyTo({
        center: [visibleStops[0].lng, visibleStops[0].lat],
        zoom: 12.8,
        pitch: is3DPitch ? 48 : 0,
        bearing: 0,
        duration: 1300,
        essential: true,
      });
    } else {
      map.flyTo({
        center: [destination.mapCenter[1], destination.mapCenter[0]],
        zoom: destination.mapZoom,
        pitch: is3DPitch ? 45 : 0,
        bearing: 0,
        duration: 1400,
        essential: true,
      });
    }
  }, [destination.id, selectedDayFilter, selectedStop?.id]);

  const handleToggle3DPitch = () => {
    const next = !is3DPitch;
    setIs3DPitch(next);
    const map = mapRef.current;
    if (map) {
      map.easeTo({ pitch: next ? 56 : 0, duration: 650 });
    }
  };

  useEffect(() => {
    const map = mapRef.current;
    if (!isOrbiting || !map || mapMode === 'googleEmbed') {
      if (orbitFrameRef.current) cancelAnimationFrame(orbitFrameRef.current);
      return;
    }

    let bearing = map.getBearing();
    const animateOrbit = () => {
      bearing = (bearing + 0.2) % 360;
      map.setBearing(bearing);
      orbitFrameRef.current = requestAnimationFrame(animateOrbit);
    };
    orbitFrameRef.current = requestAnimationFrame(animateOrbit);

    return () => {
      if (orbitFrameRef.current) cancelAnimationFrame(orbitFrameRef.current);
    };
  }, [isOrbiting, mapMode]);

  const distanceFromHotelKm = useMemo(() => {
    if (!selectedStop) return null;
    return haversineKm(
      selectedHotel.lat,
      selectedHotel.lng,
      selectedStop.lat,
      selectedStop.lng
    );
  }, [selectedHotel, selectedStop]);

  const handleSubmitCustomStop = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pendingCoords || !customName.trim()) return;

    const validUrl =
      customNoteOrLink.trim().startsWith('http://') ||
      customNoteOrLink.trim().startsWith('https://')
        ? customNoteOrLink.trim()
        : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
            `${customName.trim()} ${destination.country}`
          )}`;

    onAddCustomStop({
      day: customDay,
      period: customPeriod,
      name: customName.trim(),
      category: customCategory,
      lat: pendingCoords.lat,
      lng: pendingCoords.lng,
      duration: '1h30',
      coupleCostBRL: Math.max(0, Number(customCost) || 0),
      paymentType: customPayment,
      description:
        customNoteOrLink.trim() && !customNoteOrLink.startsWith('http')
          ? customNoteOrLink.trim()
          : `Parada personalizada criada no Dia ${customDay}.`,
      logisticsTip: `Coordenadas marcadas no mapa 3D (${pendingCoords.lat}, ${pendingCoords.lng}).`,
      imageUrl: destination.cardImageUrl || VERIFIED_IMAGES.gigAirport,
      externalUrl: validUrl,
      externalLabel: 'Ver no Google Maps',
      isCustom: true,
    });

    setCustomName('');
    setCustomNoteOrLink('');
    setPendingCoords(null);
    setIsAddingMode(false);
  };

  const activeLat = selectedStop ? selectedStop.lat : destination.mapCenter[0];
  const activeLng = selectedStop ? selectedStop.lng : destination.mapCenter[1];
  const googleEmbedSrc = `https://maps.google.com/maps?q=${activeLat},${activeLng}&hl=pt-BR&z=17&t=h&output=embed`;
  const streetViewExternalUrl = `https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${activeLat},${activeLng}`;

  const currentIdx = selectedStop
    ? visibleStops.findIndex((s) => s.id === selectedStop.id)
    : -1;

  return (
    <div className="relative w-full h-[calc(100dvh-188px)] min-h-[480px] lg:h-[calc(100vh-146px)] rounded-2xl sm:rounded-3xl overflow-hidden border border-editorial-sand shadow-editorial bg-[#0E152B]">
      {/* Mobile-First Compact Top Controls Bar (Scrollable horizontally on narrow phones so it never wraps over the map!) */}
      <div className="absolute top-3 left-3 right-14 z-20 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {/* 3 Modes Segmented Pill */}
        <div className="inline-flex items-center p-1 rounded-full bg-white/95 backdrop-blur-md shadow-lg border border-editorial-sand shrink-0">
          <button
            type="button"
            onClick={() => setMapMode('vector3d')}
            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-bold transition-all ${
              mapMode === 'vector3d'
                ? 'bg-editorial-navy text-white'
                : 'text-editorial-slate'
            }`}
          >
            <MapIcon className="w-3.5 h-3.5" />
            3D
          </button>

          <button
            type="button"
            onClick={() => setMapMode('satellite3d')}
            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-bold transition-all ${
              mapMode === 'satellite3d'
                ? 'bg-editorial-navy text-white'
                : 'text-editorial-slate'
            }`}
          >
            <Globe2 className="w-3.5 h-3.5" />
            Satélite
          </button>

          <button
            type="button"
            onClick={() => {
              setIsOrbiting(false);
              setMapMode('googleEmbed');
            }}
            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-bold transition-all ${
              mapMode === 'googleEmbed'
                ? 'bg-editorial-terracotta text-white'
                : 'text-editorial-slate'
            }`}
          >
            <MapPinned className="w-3.5 h-3.5" />
            Google
          </button>
        </div>

        {/* Camera Orbit & Tour Pills */}
        {mapMode !== 'googleEmbed' && (
          <>
            <button
              type="button"
              onClick={() => {
                if (!is3DPitch) handleToggle3DPitch();
                setIsOrbiting((prev) => !prev);
              }}
              className={`inline-flex items-center gap-1 px-3 py-2 rounded-full text-[11px] sm:text-xs font-bold shadow-lg shrink-0 border transition-colors ${
                isOrbiting
                  ? 'bg-editorial-gold text-editorial-ink border-editorial-gold'
                  : 'bg-white/95 text-editorial-navy border-editorial-sand'
              }`}
            >
              <RotateCw
                className={`w-3.5 h-3.5 ${isOrbiting ? 'animate-spin' : ''}`}
              />
              Girar 360°
            </button>

            <button
              type="button"
              onClick={handleToggle3DPitch}
              className="hidden sm:inline-flex items-center gap-1 px-3 py-2 rounded-full text-xs font-bold shadow-lg shrink-0 bg-white/95 text-editorial-navy border border-editorial-sand"
            >
              <Box className="w-3.5 h-3.5" />
              {is3DPitch ? 'Vista 3D' : 'Vista 2D'}
            </button>
          </>
        )}

        <button
          type="button"
          onClick={onToggleAutoPlay}
          className={`inline-flex items-center gap-1 px-3 py-2 rounded-full text-[11px] sm:text-xs font-bold shadow-lg shrink-0 border ${
            isAutoPlaying
              ? 'bg-editorial-terracotta text-white border-editorial-terracotta'
              : 'bg-white/95 text-editorial-navy border-editorial-sand'
          }`}
        >
          {isAutoPlaying ? (
            <>
              <Pause className="w-3.5 h-3.5" />
              Pausar
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5" />
              Tour
            </>
          )}
        </button>

        {mapMode !== 'googleEmbed' && (
          <button
            type="button"
            onClick={() => {
              setIsAddingMode((prev) => !prev);
              setPendingCoords(null);
            }}
            className={`inline-flex items-center gap-1 px-3 py-2 rounded-full text-[11px] sm:text-xs font-bold shadow-lg shrink-0 border ${
              isAddingMode
                ? 'bg-editorial-terracotta text-white border-editorial-terracotta'
                : 'bg-white/95 text-editorial-navy border-editorial-sand'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            {isAddingMode ? 'Toque no mapa...' : 'Ponto'}
          </button>
        )}
      </div>

      {/* WebGL MapLibre 3D Canvas */}
      <div
        ref={containerRef}
        className={`w-full h-full ${
          mapMode === 'googleEmbed' ? 'hidden' : 'block'
        } ${isAddingMode ? 'cursor-crosshair' : ''}`}
      />

      {/* Embedded Keyless Google Maps View */}
      {mapMode === 'googleEmbed' && (
        <div className="w-full h-full pt-14 bg-[#0E152B] flex flex-col">
          <iframe
            key={`${activeLat}-${activeLng}`}
            title="Google Maps Local"
            src={googleEmbedSrc}
            className="w-full flex-1 border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      )}

      {/* Mobile-First Bottom Sheet / Desktop Spotlight Card */}
      <AnimatePresence mode="wait">
        {selectedStop && !pendingCoords && mapMode !== 'googleEmbed' && (
          <motion.div
            key={selectedStop.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.22 }}
            className="absolute bottom-3 inset-x-3 sm:left-4 sm:right-auto sm:w-[410px] z-20 bg-white/96 backdrop-blur-xl rounded-2xl sm:rounded-3xl border border-editorial-sand shadow-2xl overflow-hidden"
          >
            {/* Compact Mobile Bar (Always visible, leaves 80% of mobile map open!) */}
            <div className="p-3 sm:p-4 flex items-center gap-3">
              <img
                src={selectedStop.imageUrl}
                alt={selectedStop.name}
                onClick={() => setMobileSheetExpanded((prev) => !prev)}
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl object-cover shrink-0 cursor-pointer border border-editorial-sand"
              />

              <div
                className="flex-1 min-w-0 cursor-pointer"
                onClick={() => setMobileSheetExpanded((prev) => !prev)}
              >
                <div className="flex items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded-full bg-editorial-navy text-editorial-goldLight font-mono text-[10px] font-bold">
                    Dia {selectedStop.day} · {selectedStop.period}
                  </span>
                  {currentIdx >= 0 && (
                    <span className="text-[10px] text-editorial-slate font-mono">
                      {currentIdx + 1}/{visibleStops.length}
                    </span>
                  )}
                </div>

                <h4 className="font-serif text-base sm:text-lg font-bold text-editorial-navy leading-tight truncate mt-0.5">
                  {selectedStop.name}
                </h4>

                <div className="flex items-center gap-2 mt-0.5 text-xs">
                  <span className="font-mono font-bold text-editorial-terracotta">
                    {selectedStop.coupleCostBRL === 0
                      ? 'Grátis / Base'
                      : formatBRL(selectedStop.coupleCostBRL)}
                  </span>
                  <span className="text-editorial-slate">·</span>
                  <button
                    type="button"
                    className="text-[11px] font-semibold text-editorial-navy inline-flex items-center gap-0.5"
                  >
                    {mobileSheetExpanded ? (
                      <>
                        Recolher <ChevronDown className="w-3.5 h-3.5" />
                      </>
                    ) : (
                      <>
                        Detalhes &amp; 360° <ChevronUp className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Quick Prev / Next Thumb Stepper */}
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={onPrevStop}
                  aria-label="Parada anterior"
                  className="w-9 h-9 rounded-full bg-editorial-cream hover:bg-editorial-sand flex items-center justify-center text-editorial-navy"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onNextStop}
                  aria-label="Próxima parada"
                  className="w-9 h-9 rounded-full bg-editorial-navy text-white flex items-center justify-center"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Expandable Rich Detail Drawer */}
            <AnimatePresence>
              {mobileSheetExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="border-t border-editorial-sand px-4 pb-4 pt-3 space-y-3 bg-editorial-paper/60"
                >
                  <div className="relative h-36 w-full rounded-xl overflow-hidden">
                    <img
                      src={selectedStop.imageUrl}
                      alt={selectedStop.name}
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => setMobileSheetExpanded(false)}
                      className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/60 text-white flex items-center justify-center"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between text-xs text-editorial-slate">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {selectedStop.duration}
                    </span>
                    {distanceFromHotelKm !== null && (
                      <span>
                        {distanceFromHotelKm < 1
                          ? `${Math.round(distanceFromHotelKm * 1000)}m do hotel`
                          : `${distanceFromHotelKm.toFixed(1)} km do hotel`}
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-editorial-ink/85 leading-relaxed">
                    {selectedStop.description}
                  </p>

                  <div>
                    <button
                      type="button"
                      onClick={() => setShowTip((prev) => !prev)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-editorial-terracotta"
                    >
                      <Lightbulb className="w-3.5 h-3.5" />
                      {showTip ? 'Ocultar dica prática' : 'Ver dica prática'}
                    </button>
                    {showTip && (
                      <p className="mt-1.5 p-2.5 rounded-xl bg-white border border-editorial-sand text-xs text-editorial-slate leading-relaxed">
                        {selectedStop.logisticsTip}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setMapMode('googleEmbed')}
                      className="inline-flex items-center justify-center gap-1 py-2.5 px-2 rounded-xl bg-editorial-cream text-editorial-navy text-[11px] font-bold"
                    >
                      <MapPinned className="w-3.5 h-3.5" />
                      Google
                    </button>

                    <a
                      href={streetViewExternalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1 py-2.5 px-2 rounded-xl bg-white border border-editorial-sand text-editorial-navy text-[11px] font-bold"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      Rua 360°
                    </a>

                    <a
                      href={selectedStop.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1 py-2.5 px-2 rounded-xl bg-editorial-navy text-white text-[11px] font-bold"
                    >
                      Reserva
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <button
                      type="button"
                      onClick={() => onToggleStopEnabled(selectedStop.id)}
                      className={`text-xs font-semibold inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border ${
                        !disabledSet.has(selectedStop.id)
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                          : 'bg-stone-100 border-stone-200 text-stone-600'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                      {!disabledSet.has(selectedStop.id)
                        ? 'Incluído no orçamento'
                        : 'Fora do orçamento'}
                    </button>

                    {selectedStop.isCustom && (
                      <button
                        type="button"
                        onClick={() => {
                          onDeleteCustomStop(selectedStop.id);
                          onSelectStop(null);
                        }}
                        className="p-2 rounded-lg bg-rose-50 text-rose-600 border border-rose-200"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Custom Stop Form Overlay */}
      {pendingCoords && (
        <div className="absolute bottom-3 inset-x-3 sm:left-4 sm:right-auto sm:w-[410px] z-30 bg-white rounded-2xl sm:rounded-3xl border-2 border-editorial-gold p-4 sm:p-5 shadow-2xl">
          <form onSubmit={handleSubmitCustomStop} className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h4 className="font-serif text-lg font-bold text-editorial-navy">
                Novo Ponto ({pendingCoords.lat}, {pendingCoords.lng})
              </h4>
              <button
                type="button"
                onClick={() => {
                  setPendingCoords(null);
                  setIsAddingMode(false);
                }}
                className="text-xs text-editorial-slate"
              >
                Cancelar
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <input
                type="text"
                required
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                placeholder="Nome do local *"
                className="col-span-2 px-3 py-2 rounded-xl border border-editorial-sand bg-editorial-paper"
              />

              <select
                value={customDay}
                onChange={(e) => setCustomDay(Number(e.target.value))}
                className="px-3 py-2 rounded-xl border border-editorial-sand bg-editorial-paper"
              >
                {destination.days.map((d) => (
                  <option key={d.day} value={d.day}>
                    Dia {d.day}
                  </option>
                ))}
              </select>

              <select
                value={customPeriod}
                onChange={(e) => setCustomPeriod(e.target.value as PeriodOfDay)}
                className="px-3 py-2 rounded-xl border border-editorial-sand bg-editorial-paper"
              >
                <option value="Manhã">Manhã</option>
                <option value="Tarde">Tarde</option>
                <option value="Noite">Noite</option>
              </select>

              <select
                value={customCategory}
                onChange={(e) =>
                  setCustomCategory(e.target.value as StopCategory)
                }
                className="px-3 py-2 rounded-xl border border-editorial-sand bg-editorial-paper"
              >
                <option value="atracao">Experiência</option>
                <option value="restaurante">Gastronomia</option>
                <option value="transporte">Logística</option>
              </select>

              <input
                type="number"
                min="0"
                step="10"
                value={customCost}
                onChange={(e) => setCustomCost(e.target.value)}
                placeholder="Custo R$"
                className="px-3 py-2 rounded-xl border border-editorial-sand bg-editorial-paper font-mono"
              />

              <select
                value={customPayment}
                onChange={(e) =>
                  setCustomPayment(e.target.value as 'avista' | 'parcelavel')
                }
                className="px-3 py-2 rounded-xl border border-editorial-sand bg-editorial-paper"
              >
                <option value="avista">À Vista</option>
                <option value="parcelavel">Parcelável</option>
              </select>

              <input
                type="text"
                value={customNoteOrLink}
                onChange={(e) => setCustomNoteOrLink(e.target.value)}
                placeholder="Nota ou link"
                className="px-3 py-2 rounded-xl border border-editorial-sand bg-editorial-paper"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-editorial-navy text-white text-xs font-bold"
            >
              Salvar Parada no Mapa
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
