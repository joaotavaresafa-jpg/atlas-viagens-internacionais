import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  Thermometer,
  Plane,
  FileText,
  Map,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  X,
  ChevronDown,
  ExternalLink,
  Maximize2,
  MapPin,
} from 'lucide-react';
import { Destination } from '../types/travel';
import { BudgetBreakdownResult, formatBRL } from '../utils/budget';
import { PF_PASSPORT_OFFICIAL_URL } from '../data/constants';

interface EditorialHeroProps {
  destinations: Destination[];
  destination: Destination;
  budget: BudgetBreakdownResult;
  onSelectDestination: (id: string) => void;
  onOpenMapMode: (initialDay?: number) => void;
  onOpenSimulatorMode: () => void;
}

export const EditorialHero: React.FC<EditorialHeroProps> = ({
  destinations,
  destination,
  budget,
  onSelectDestination,
  onOpenMapMode,
  onOpenSimulatorMode,
}) => {
  const [heroSceneIdx, setHeroSceneIdx] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [showLogisticsDetail, setShowLogisticsDetail] = useState(false);

  useEffect(() => {
    setHeroSceneIdx(0);
    setShowLogisticsDetail(false);
  }, [destination.id]);

  const isRG = destination.documentRequirement === 'RG_MERCOSUL';
  const activeScene =
    destination.gallery[heroSceneIdx] || destination.gallery[0];

  return (
    <div className="pb-10 sm:pb-20">
      {/* 1. Mobile-First Immersive Cinema Hero */}
      <AnimatePresence mode="wait">
        <motion.section
          key={destination.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="relative min-h-[500px] h-[68dvh] sm:h-[74vh] max-h-[760px] w-full overflow-hidden bg-editorial-navy"
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={activeScene?.url || destination.heroImageUrl}
              src={activeScene?.url || destination.heroImageUrl}
              alt={activeScene?.caption || destination.name}
              initial={{ opacity: 0.4, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.4 }}
              transition={{ duration: 0.75, ease: 'easeOut' }}
              className="w-full h-full object-cover object-center"
            />
          </AnimatePresence>

          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1023] via-[#0B1023]/45 to-black/25" />

          {/* Top Scene Badge + Fullscreen */}
          <div className="absolute top-4 sm:top-6 inset-x-0 max-w-[1400px] mx-auto px-4 sm:px-10 flex items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/45 backdrop-blur-md border border-white/15 text-[11px] sm:text-xs text-white/90 truncate">
              <MapPin className="w-3.5 h-3.5 text-editorial-goldLight shrink-0" />
              <span className="truncate">
                {activeScene?.location || destination.country}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setLightboxIndex(heroSceneIdx)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/45 hover:bg-black/70 backdrop-blur-md border border-white/15 text-[11px] sm:text-xs text-white shrink-0"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              Ampliar
            </button>
          </div>

          {/* Bottom Content */}
          <div className="absolute inset-x-0 bottom-0 max-w-[1400px] mx-auto px-4 sm:px-10 pb-8 sm:pb-14">
            <div className="max-w-3xl space-y-3 sm:space-y-4">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2.5">
                <span className="px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-[11px] uppercase tracking-[0.18em] font-bold bg-editorial-gold text-editorial-ink">
                  {destination.country}
                </span>
                <span className="px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-[11px] uppercase tracking-wider font-medium bg-white/15 text-white backdrop-blur-md">
                  {destination.travelStyle}
                </span>
                <span
                  className={`px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-[11px] font-semibold backdrop-blur-md ${
                    isRG
                      ? 'bg-emerald-500/35 text-emerald-100'
                      : 'bg-amber-500/35 text-amber-100'
                  }`}
                >
                  {isRG ? 'Só RG (< 10 anos)' : 'Passaporte Incluso'}
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-5xl lg:text-[62px] text-white font-semibold leading-[1.05] tracking-tight">
                {destination.name}
              </h1>

              <p className="font-serif italic text-base sm:text-2xl text-editorial-goldLight/95 leading-snug line-clamp-2 sm:line-clamp-none">
                “{destination.editorialHeadline}”
              </p>

              {/* Thumb-Friendly Mobile CTAs */}
              <div className="pt-2 sm:pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-4">
                <button
                  type="button"
                  onClick={() => onOpenMapMode()}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-white text-editorial-navy font-bold text-xs sm:text-sm hover:bg-editorial-goldLight transition-all shadow-lg"
                >
                  <Map className="w-4 h-4" />
                  Abrir Mapa 3D ({destination.durationDays} Dias)
                </button>

                <button
                  type="button"
                  onClick={onOpenSimulatorMode}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-white/15 hover:bg-white/25 text-white backdrop-blur-md border border-white/25 font-semibold text-xs sm:text-sm transition-all"
                >
                  <SlidersHorizontal className="w-4 h-4 text-editorial-goldLight" />
                  {formatBRL(budget.totalBRL)} · 12x{' '}
                  {formatBRL(budget.installments.x12)}
                </button>
              </div>
            </div>

            {/* Scene Thumbnails Strip */}
            <div className="mt-5 sm:mt-7 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {destination.gallery.map((photo, idx) => {
                const active = idx === heroSceneIdx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setHeroSceneIdx(idx)}
                    className={`relative h-11 sm:h-14 rounded-xl overflow-hidden transition-all shrink-0 border-2 ${
                      active
                        ? 'w-20 sm:w-28 border-editorial-gold ring-2 ring-editorial-gold/40'
                        : 'w-12 sm:w-16 border-white/25 opacity-70'
                    }`}
                  >
                    <img
                      src={photo.url}
                      alt={photo.location}
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </motion.section>
      </AnimatePresence>

      {/* 2. Mobile Horizontal Swipeable Destination Ribbon */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-10 -mt-5 sm:-mt-7 relative z-20">
        <div className="bg-white/95 backdrop-blur-md rounded-2xl sm:rounded-3xl p-2.5 sm:p-4 border border-editorial-sand shadow-editorial">
          <div className="flex sm:grid sm:grid-cols-5 gap-2.5 overflow-x-auto no-scrollbar snap-x">
            {destinations.map((d) => {
              const selected = d.id === destination.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => onSelectDestination(d.id)}
                  className={`snap-start shrink-0 w-[180px] sm:w-auto flex items-center gap-2.5 p-2 rounded-xl sm:rounded-2xl text-left transition-all ${
                    selected
                      ? 'bg-editorial-navy text-white shadow-md'
                      : 'bg-editorial-paper/70 sm:bg-transparent hover:bg-editorial-cream/80 text-editorial-ink'
                  }`}
                >
                  <img
                    src={d.cardImageUrl}
                    alt={d.country}
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <span
                      className={`text-[9px] sm:text-[10px] uppercase tracking-wider font-bold block truncate ${
                        selected
                          ? 'text-editorial-goldLight'
                          : 'text-editorial-terracotta'
                      }`}
                    >
                      {d.country}
                    </span>
                    <span className="text-xs font-semibold truncate block">
                      {d.name.split('&')[0]}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. Breathable Editorial Story + 2x2 Essential Metrics */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-10 mt-10 sm:mt-16 space-y-12 sm:space-y-16">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-4 sm:space-y-6">
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.22em] text-editorial-terracotta font-bold">
              A Experiência
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-editorial-navy leading-tight">
              Por que {destination.country} em {destination.bestMonthWindow}?
            </h2>
            <p className="text-sm sm:text-lg text-editorial-ink/80 leading-relaxed">
              {destination.editorialPitch}
            </p>
            <div className="space-y-2.5 pt-1">
              {destination.whyChoose.map((point, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 text-xs sm:text-sm text-editorial-ink/85"
                >
                  <span className="w-6 h-6 rounded-full bg-editorial-gold/20 text-editorial-navy font-mono text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    0{idx + 1}
                  </span>
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-3 sm:gap-5">
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-editorial-sand/80 shadow-sm space-y-1.5">
              <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-editorial-terracotta" />
              <span className="text-[10px] sm:text-xs uppercase tracking-wider text-editorial-slate block">
                Melhor Mês
              </span>
              <p className="font-serif text-lg sm:text-2xl font-bold text-editorial-navy leading-tight">
                {destination.bestMonthWindow}
              </p>
            </div>

            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-editorial-sand/80 shadow-sm space-y-1.5">
              <Plane className="w-4 h-4 sm:w-5 sm:h-5 text-editorial-navy" />
              <span className="text-[10px] sm:text-xs uppercase tracking-wider text-editorial-slate block">
                Voo do GIG
              </span>
              <p className="font-serif text-lg sm:text-2xl font-bold text-editorial-navy leading-tight">
                {destination.flightTimeFromGIG.split('(')[0]}
              </p>
              <a
                href={destination.baseCosts.googleFlightsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-editorial-terracotta hover:underline"
              >
                Google Flights
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-editorial-sand/80 shadow-sm space-y-1.5">
              <Thermometer className="w-4 h-4 sm:w-5 sm:h-5 text-editorial-sage" />
              <span className="text-[10px] sm:text-xs uppercase tracking-wider text-editorial-slate block">
                Clima Médio
              </span>
              <p className="font-serif text-lg sm:text-2xl font-bold text-editorial-navy leading-tight">
                {destination.avgTempC.split('(')[0]}
              </p>
            </div>

            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-editorial-sand/80 shadow-sm space-y-1.5">
              <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-editorial-gold" />
              <span className="text-[10px] sm:text-xs uppercase tracking-wider text-editorial-slate block">
                Documento
              </span>
              <p className="font-serif text-lg sm:text-2xl font-bold text-editorial-navy leading-tight">
                {isRG ? 'Só RG (< 10a)' : 'Passaporte'}
              </p>
            </div>
          </div>
        </div>

        {/* 4. Mobile Swipe Carousel / Desktop Bento Photo Mosaic */}
        <div className="space-y-4 sm:space-y-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <span className="text-[11px] uppercase tracking-[0.2em] text-editorial-gold font-bold">
                Galeria do Destino
              </span>
              <h3 className="font-serif text-2xl sm:text-4xl font-bold text-editorial-navy mt-0.5">
                Cenários Reais que Vocês Vão Viver
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setLightboxIndex(0)}
              className="text-xs font-semibold text-editorial-navy shrink-0 inline-flex items-center gap-1"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Tela cheia</span>
            </button>
          </div>

          {/* Mobile Horizontal Snap Carousel */}
          <div className="flex md:hidden gap-3 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2">
            {destination.gallery.map((photo, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="snap-center shrink-0 w-[84vw] h-64 relative rounded-2xl overflow-hidden text-left"
              >
                <img
                  src={photo.url}
                  alt={photo.caption}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-[10px] uppercase tracking-widest text-editorial-goldLight font-bold">
                    {photo.location}
                  </span>
                  <p className="font-serif text-lg text-white leading-snug mt-0.5">
                    {photo.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Desktop Bento Grid */}
          <div className="hidden md:grid md:grid-cols-12 gap-4 h-[450px]">
            {destination.gallery[0] && (
              <button
                type="button"
                onClick={() => setLightboxIndex(0)}
                className="md:col-span-6 relative h-full rounded-3xl overflow-hidden group text-left"
              >
                <img
                  src={destination.gallery[0].url}
                  alt={destination.gallery[0].caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-6 right-6">
                  <span className="text-[10px] uppercase tracking-widest text-editorial-goldLight font-bold">
                    {destination.gallery[0].location}
                  </span>
                  <p className="font-serif text-2xl text-white mt-0.5">
                    {destination.gallery[0].caption}
                  </p>
                </div>
              </button>
            )}
            <div className="md:col-span-6 grid grid-cols-2 gap-4 h-full">
              {destination.gallery.slice(1, 5).map((photo, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setLightboxIndex(idx + 1)}
                  className="relative h-full rounded-3xl overflow-hidden group text-left"
                >
                  <img
                    src={photo.url}
                    alt={photo.caption}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="text-[10px] uppercase tracking-wider text-editorial-goldLight font-bold block">
                      {photo.location}
                    </span>
                    <p className="text-xs text-white/95 line-clamp-2 mt-0.5">
                      {photo.caption}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 5. Visual Day Preview Cards (Horizontal Swipe on Mobile, 4-Grid on Desktop) */}
        <div className="space-y-4 sm:space-y-6">
          <div className="flex items-end justify-between">
            <div>
              <span className="text-[11px] uppercase tracking-[0.2em] text-editorial-terracotta font-bold">
                Roteiro de {destination.durationDays} Dias
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-editorial-navy mt-0.5">
                Toque em um Dia para Voar pelo Mapa 3D
              </h3>
            </div>
          </div>

          <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2">
            {destination.days.map((day) => {
              const coverStop = day.stops[1] || day.stops[0];
              return (
                <button
                  key={day.day}
                  type="button"
                  onClick={() => onOpenMapMode(day.day)}
                  className="snap-start shrink-0 w-[78vw] sm:w-auto group bg-white rounded-2xl sm:rounded-3xl overflow-hidden border border-editorial-sand hover:border-editorial-gold shadow-sm text-left flex flex-col"
                >
                  <div className="relative h-40 sm:h-44 w-full overflow-hidden bg-editorial-sand">
                    <img
                      src={coverStop?.imageUrl || destination.cardImageUrl}
                      alt={day.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-editorial-navy/90 text-editorial-goldLight font-mono text-xs font-bold">
                      Dia 0{day.day}
                    </span>
                    <span className="absolute bottom-2.5 left-3 right-3 text-[11px] text-white/90 font-medium truncate">
                      {day.neighborhoodFocus}
                    </span>
                  </div>
                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <h4 className="font-serif text-lg sm:text-xl font-bold text-editorial-navy leading-snug">
                        {day.title}
                      </h4>
                      <p className="text-xs text-editorial-slate mt-1 line-clamp-2">
                        {day.subtitle}
                      </p>
                    </div>
                    <span className="text-xs font-bold text-editorial-terracotta pt-2 border-t border-editorial-sand/60">
                      Ver {day.stops.length} paradas no mapa 3D →
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 6. Collapsible Practical Info */}
        <div className="bg-white rounded-2xl sm:rounded-3xl border border-editorial-sand overflow-hidden">
          <button
            type="button"
            onClick={() => setShowLogisticsDetail((prev) => !prev)}
            className="w-full px-5 sm:px-8 py-4 sm:py-5 flex items-center justify-between text-left"
          >
            <div>
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-editorial-gold font-bold block">
                Regras de Embarque &amp; Câmbio
              </span>
              <span className="font-serif text-lg sm:text-2xl font-bold text-editorial-navy">
                Documentação, Bagagem, Vacinas e Cias Aéreas
              </span>
            </div>
            <ChevronDown
              className={`w-5 h-5 text-editorial-navy shrink-0 transition-transform ${
                showLogisticsDetail ? 'rotate-180' : ''
              }`}
            />
          </button>

          <AnimatePresence>
            {showLogisticsDetail && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="border-t border-editorial-sand px-5 sm:px-8 py-5 bg-editorial-paper/50 grid md:grid-cols-3 gap-5 text-xs"
              >
                <div className="space-y-1.5">
                  <h4 className="font-bold text-editorial-navy text-sm">
                    Requisito de Entrada
                  </h4>
                  <p className="text-editorial-slate leading-relaxed">
                    {destination.documentExplanation}
                  </p>
                  <a
                    href={PF_PASSPORT_OFFICIAL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-editorial-navy underline"
                  >
                    Portal Oficial Polícia Federal
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                <div className="space-y-1.5">
                  <h4 className="font-bold text-editorial-navy text-sm">
                    Vacinas, Vistos &amp; Seguro
                  </h4>
                  <p className="text-editorial-slate leading-relaxed">
                    {destination.vaccineOrVisaNote}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h4 className="font-bold text-editorial-navy text-sm">
                    Voos GIG &amp; Bagagem
                  </h4>
                  <p className="text-editorial-slate leading-relaxed">
                    <strong>Cias:</strong> {destination.airlineOptions}.{' '}
                    <strong>Bagagem:</strong>{' '}
                    {destination.baseCosts.baggageIncluded}.{' '}
                    <strong>Câmbio:</strong> {destination.exchangeReference}.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-3 sm:p-4"
            onClick={() => setLightboxIndex(null)}
          >
            <div
              className="relative max-w-5xl w-full flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="self-end mb-3 text-white/90 inline-flex items-center gap-1.5 text-xs uppercase tracking-widest py-1.5 px-3.5 rounded-full bg-white/15"
              >
                Fechar
                <X className="w-4 h-4" />
              </button>

              <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] max-h-[72vh] rounded-2xl overflow-hidden bg-black border border-white/15">
                <img
                  src={destination.gallery[lightboxIndex].url}
                  alt={destination.gallery[lightboxIndex].caption}
                  className="w-full h-full object-contain"
                />
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + destination.gallery.length) %
                        destination.gallery.length
                    )
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex + 1) % destination.gallery.length
                    )
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-3 text-center max-w-xl px-2">
                <p className="text-[11px] uppercase tracking-[0.2em] text-editorial-goldLight font-semibold">
                  {destination.gallery[lightboxIndex].location}
                </p>
                <p className="font-serif text-base sm:text-xl text-white mt-1">
                  {destination.gallery[lightboxIndex].caption}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
