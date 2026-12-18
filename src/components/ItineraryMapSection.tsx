import React, { useEffect, useMemo, useState } from 'react';
import { Check, Building2, List } from 'lucide-react';
import {
  Destination,
  DestinationUserCustomization,
  ItineraryStop,
  StopCategory,
} from '../types/travel';
import { formatBRL } from '../utils/budget';
import { CATEGORY_META, InteractiveRouteMap } from './InteractiveRouteMap';

interface ItineraryMapSectionProps {
  destination: Destination;
  customization: DestinationUserCustomization;
  initialDay?: number;
  onToggleStop: (stopId: string) => void;
  onAddCustomStop: (newStop: Omit<ItineraryStop, 'id' | 'orderInDay'>) => void;
  onDeleteCustomStop: (stopId: string) => void;
  onOpenHotelSelector: () => void;
}

export const ItineraryMapSection: React.FC<ItineraryMapSectionProps> = ({
  destination,
  customization,
  initialDay,
  onToggleStop,
  onAddCustomStop,
  onDeleteCustomStop,
  onOpenHotelSelector,
}) => {
  const [selectedDay, setSelectedDay] = useState<number | 'ALL'>(
    initialDay || 1
  );
  const [categoryFilter, setCategoryFilter] = useState<StopCategory | 'ALL'>(
    'ALL'
  );
  const [selectedStop, setSelectedStop] = useState<ItineraryStop | null>(null);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [mobileListOpen, setMobileListOpen] = useState(false);

  const enrichedDays = useMemo(() => {
    return destination.days.map((dayPlan) => {
      const customForDay = customization.customStops.filter(
        (cs) => cs.day === dayPlan.day
      );
      return {
        ...dayPlan,
        stops: [...dayPlan.stops, ...customForDay].sort(
          (a, b) => a.orderInDay - b.orderInDay
        ),
      };
    });
  }, [customization.customStops, destination.days]);

  useEffect(() => {
    const targetDay = initialDay || 1;
    setSelectedDay(targetDay);
    setCategoryFilter('ALL');
    setIsAutoPlaying(false);
    setMobileListOpen(false);
    const firstDayStops =
      destination.days.find((d) => d.day === targetDay)?.stops || [];
    setSelectedStop(firstDayStops[0] || null);
  }, [destination.id, initialDay]);

  const visibleStops = useMemo(() => {
    return enrichedDays
      .filter((d) => selectedDay === 'ALL' || d.day === selectedDay)
      .flatMap((d) => d.stops)
      .filter(
        (s) => categoryFilter === 'ALL' || s.category === categoryFilter
      );
  }, [categoryFilter, enrichedDays, selectedDay]);

  const currentDayPlan = useMemo(
    () =>
      selectedDay === 'ALL'
        ? null
        : enrichedDays.find((d) => d.day === selectedDay) || enrichedDays[0],
    [enrichedDays, selectedDay]
  );

  useEffect(() => {
    if (!isAutoPlaying || visibleStops.length === 0) return;
    const timer = setInterval(() => {
      setSelectedStop((prev) => {
        if (!prev) return visibleStops[0];
        const idx = visibleStops.findIndex((s) => s.id === prev.id);
        return visibleStops[(idx + 1) % visibleStops.length];
      });
    }, 4200);
    return () => clearInterval(timer);
  }, [isAutoPlaying, visibleStops]);

  const handleSelectDay = (day: number | 'ALL') => {
    setSelectedDay(day);
    setIsAutoPlaying(false);
    if (day !== 'ALL') {
      const dayObj = enrichedDays.find((d) => d.day === day);
      setSelectedStop(dayObj?.stops[0] || null);
    } else {
      setSelectedStop(visibleStops[0] || null);
    }
  };

  const handlePrevStop = () => {
    setIsAutoPlaying(false);
    if (visibleStops.length === 0) return;
    if (!selectedStop) {
      setSelectedStop(visibleStops[0]);
      return;
    }
    const idx = visibleStops.findIndex((s) => s.id === selectedStop.id);
    const prevIdx = (idx - 1 + visibleStops.length) % visibleStops.length;
    setSelectedStop(visibleStops[prevIdx]);
  };

  const handleNextStop = () => {
    setIsAutoPlaying(false);
    if (visibleStops.length === 0) return;
    if (!selectedStop) {
      setSelectedStop(visibleStops[0]);
      return;
    }
    const idx = visibleStops.findIndex((s) => s.id === selectedStop.id);
    const nextIdx = (idx + 1) % visibleStops.length;
    setSelectedStop(visibleStops[nextIdx]);
  };

  const disabledSet = useMemo(
    () => new Set(customization.disabledStopIds),
    [customization.disabledStopIds]
  );
  const selectedHotel = destination.hotels[customization.selectedHotelTier];

  return (
    <section className="max-w-[1520px] mx-auto px-3 sm:px-6 py-2.5 sm:py-4 space-y-2.5 sm:space-y-4">
      {/* Top Swipeable Day Bar (Mobile-First Touch Strip) */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
          {destination.days.map((d) => {
            const active = selectedDay === d.day;
            return (
              <button
                key={d.day}
                type="button"
                onClick={() => handleSelectDay(d.day)}
                className={`px-3.5 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-editorial-navy text-white shadow-sm'
                    : 'bg-white text-editorial-slate border border-editorial-sand'
                }`}
              >
                Dia 0{d.day}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => handleSelectDay('ALL')}
            className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
              selectedDay === 'ALL'
                ? 'bg-editorial-gold text-editorial-ink shadow-sm'
                : 'bg-white text-editorial-slate border border-editorial-sand'
            }`}
          >
            Todos ({destination.durationDays}d)
          </button>
        </div>

        {/* Mobile Drawer Toggle for Full List vs Desktop Category Filter */}
        <button
          type="button"
          onClick={() => setMobileListOpen((prev) => !prev)}
          className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-editorial-cream text-editorial-navy text-xs font-bold border border-editorial-sand shrink-0"
        >
          <List className="w-3.5 h-3.5" />
          {mobileListOpen ? 'Ver Mapa' : `Lista (${visibleStops.length})`}
        </button>

        <div className="hidden lg:flex items-center gap-1.5">
          {(['ALL', 'atracao', 'restaurante', 'transporte'] as const).map(
            (cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-full text-[11px] font-semibold transition-colors whitespace-nowrap ${
                  categoryFilter === cat
                    ? 'bg-editorial-cream text-editorial-navy border border-editorial-navy/30'
                    : 'text-editorial-slate hover:text-editorial-ink'
                }`}
              >
                {cat === 'ALL' ? 'Tudo' : CATEGORY_META[cat].label}
              </button>
            )
          )}
        </div>
      </div>

      {/* Mobile-First Layout: On Mobile, Map is Front & Center (unless user toggled Lista); On Desktop, 4/8 Split */}
      <div className="grid lg:grid-cols-12 gap-5 items-stretch">
        {/* Sidebar List: Hidden on Mobile unless 'Lista' tapped, Always visible on Desktop */}
        <div
          className={`${
            mobileListOpen ? 'flex' : 'hidden lg:flex'
          } lg:col-span-4 flex-col justify-between bg-white rounded-2xl sm:rounded-3xl border border-editorial-sand p-4 sm:p-5 lg:h-[calc(100vh-146px)] overflow-y-auto space-y-4`}
        >
          <div className="space-y-4">
            {currentDayPlan ? (
              <div className="pb-3 border-b border-editorial-sand">
                <span className="text-[11px] uppercase tracking-[0.18em] text-editorial-terracotta font-bold">
                  Dia 0{currentDayPlan.day} · {currentDayPlan.neighborhoodFocus}
                </span>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-editorial-navy mt-0.5 leading-snug">
                  {currentDayPlan.title}
                </h2>
                <p className="text-xs text-editorial-slate mt-1">
                  {currentDayPlan.subtitle}
                </p>
              </div>
            ) : (
              <div className="pb-3 border-b border-editorial-sand">
                <span className="text-[11px] uppercase tracking-[0.18em] text-editorial-gold font-bold">
                  Rota Completa · {destination.durationDays} Dias
                </span>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-editorial-navy mt-0.5">
                  Todas as Paradas
                </h2>
              </div>
            )}

            <div className="space-y-2.5">
              {visibleStops.map((stop) => {
                const isSelected = selectedStop?.id === stop.id;
                const isEnabled = !disabledSet.has(stop.id);
                const meta = CATEGORY_META[stop.category];

                return (
                  <div
                    key={stop.id}
                    onClick={() => {
                      setIsAutoPlaying(false);
                      setSelectedStop(stop);
                      setMobileListOpen(false);
                    }}
                    className={`group rounded-2xl p-3 border transition-all cursor-pointer flex items-center gap-3 ${
                      isSelected
                        ? 'bg-editorial-navy text-white border-editorial-navy shadow-md'
                        : 'bg-editorial-paper/60 hover:bg-white border-editorial-sand'
                    } ${!isEnabled ? 'opacity-50' : ''}`}
                  >
                    <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden shrink-0 bg-editorial-sand">
                      <img
                        src={stop.imageUrl}
                        alt={stop.name}
                        className="w-full h-full object-cover"
                      />
                      <span
                        className="absolute bottom-1 right-1 w-5 h-5 rounded-full text-[10px] font-mono font-bold text-white flex items-center justify-center shadow"
                        style={{ backgroundColor: meta.color }}
                      >
                        {selectedDay === 'ALL'
                          ? `${stop.day}.${stop.orderInDay}`
                          : stop.orderInDay}
                      </span>
                    </div>

                    <div className="flex-1 min-w-0">
                      <span
                        className={`text-[10px] uppercase tracking-wider font-bold block ${
                          isSelected
                            ? 'text-editorial-goldLight'
                            : 'text-editorial-terracotta'
                        }`}
                      >
                        {selectedDay === 'ALL' ? `Dia ${stop.day} · ` : ''}
                        {stop.period} · {meta.label}
                      </span>

                      <h4
                        className={`font-serif text-base font-bold leading-snug line-clamp-1 mt-0.5 ${
                          isSelected ? 'text-white' : 'text-editorial-ink'
                        }`}
                      >
                        {stop.name}
                      </h4>

                      <div className="flex items-center justify-between mt-1">
                        <span
                          className={`font-mono text-xs font-semibold ${
                            isSelected
                              ? 'text-editorial-goldLight'
                              : 'text-editorial-navy'
                          }`}
                        >
                          {stop.coupleCostBRL === 0
                            ? 'Incluso / Grátis'
                            : formatBRL(stop.coupleCostBRL)}
                        </span>
                        <span
                          className={`text-[10px] ${
                            isSelected ? 'text-white/70' : 'text-editorial-slate'
                          }`}
                        >
                          {stop.duration}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleStop(stop.id);
                      }}
                      className={`w-8 h-8 rounded-full flex items-center justify-center border shrink-0 transition-colors ${
                        isEnabled
                          ? isSelected
                            ? 'bg-editorial-gold border-editorial-gold text-editorial-ink'
                            : 'bg-editorial-navy border-editorial-navy text-white'
                          : 'border-editorial-sand text-transparent'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-3 border-t border-editorial-sand">
            <div className="p-3 rounded-2xl bg-editorial-cream/70 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={selectedHotel.imageUrl}
                  alt={selectedHotel.name}
                  className="w-11 h-11 rounded-xl object-cover shrink-0"
                />
                <div className="min-w-0">
                  <span className="text-[10px] uppercase tracking-wider text-editorial-slate font-bold flex items-center gap-1">
                    <Building2 className="w-3 h-3 text-editorial-navy" />
                    Hospedagem Base
                  </span>
                  <p className="text-xs font-bold text-editorial-navy truncate">
                    {selectedHotel.name}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onOpenHotelSelector}
                className="px-3 py-1.5 rounded-xl bg-white text-editorial-navy text-[11px] font-bold border border-editorial-sand shrink-0"
              >
                Trocar
              </button>
            </div>
          </div>
        </div>

        {/* 3D Map Canvas: Always visible on Desktop, Full-Screen on Mobile when not viewing List */}
        <div
          className={`${
            mobileListOpen ? 'hidden lg:block' : 'block'
          } lg:col-span-8`}
        >
          <InteractiveRouteMap
            destination={destination}
            selectedHotel={selectedHotel}
            visibleStops={visibleStops}
            disabledStopIds={customization.disabledStopIds}
            selectedStop={selectedStop}
            selectedDayFilter={selectedDay}
            isAutoPlaying={isAutoPlaying}
            onToggleAutoPlay={() => setIsAutoPlaying((prev) => !prev)}
            onPrevStop={handlePrevStop}
            onNextStop={handleNextStop}
            onSelectStop={(st) => {
              setIsAutoPlaying(false);
              setSelectedStop(st);
            }}
            onToggleStopEnabled={onToggleStop}
            onAddCustomStop={onAddCustomStop}
            onDeleteCustomStop={onDeleteCustomStop}
          />
        </div>
      </div>
    </section>
  );
};
