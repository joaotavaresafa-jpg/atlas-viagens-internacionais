import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Compass,
  Map,
  Sparkles,
  SlidersHorizontal,
  LayoutGrid,
  ChevronDown,
  RotateCcw,
  ShieldCheck,
  FileCheck2,
  Check,
  X,
} from 'lucide-react';
import { Destination } from '../types/travel';
import { BudgetBreakdownResult, formatBRL } from '../utils/budget';

export type WorkspaceView = 'atmosfera' | 'mapa' | 'orcamento' | 'comparativo';

interface DestinationHeaderProps {
  destinations: Destination[];
  budgetsByDestId: Record<string, BudgetBreakdownResult>;
  activeDestId: string;
  activeView: WorkspaceView;
  onSelectDestination: (id: string) => void;
  onChangeView: (view: WorkspaceView) => void;
  onResetCurrent: () => void;
}

export const DestinationHeader: React.FC<DestinationHeaderProps> = ({
  destinations,
  budgetsByDestId,
  activeDestId,
  activeView,
  onSelectDestination,
  onChangeView,
  onResetCurrent,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const activeDest =
    destinations.find((d) => d.id === activeDestId) || destinations[0];
  const activeBudget = budgetsByDestId[activeDest.id];

  const navItems: {
    id: WorkspaceView;
    label: string;
    mobileLabel: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'atmosfera',
      label: '1. O Lugar',
      mobileLabel: 'O Lugar',
      icon: <Sparkles className="w-4 h-4 sm:w-4 sm:h-4" />,
    },
    {
      id: 'mapa',
      label: '2. Mapa 3D & Trajeto',
      mobileLabel: 'Mapa 3D',
      icon: <Map className="w-4 h-4 sm:w-4 sm:h-4" />,
    },
    {
      id: 'orcamento',
      label: '3. Hotéis & Simulador',
      mobileLabel: 'Hotéis & R$',
      icon: <SlidersHorizontal className="w-4 h-4 sm:w-4 sm:h-4" />,
    },
    {
      id: 'comparativo',
      label: 'Comparar os 5',
      mobileLabel: 'Comparar',
      icon: <LayoutGrid className="w-4 h-4 sm:w-4 sm:h-4" />,
    },
  ];

  return (
    <>
      {/* Top Bar (Compact 60px on Mobile, 72px on Desktop) */}
      <header className="sticky top-0 z-40 bg-editorial-paper/92 backdrop-blur-xl border-b border-editorial-sand/80">
        <div className="max-w-[1480px] mx-auto px-3 sm:px-8 h-[60px] sm:h-[72px] flex items-center justify-between gap-2 sm:gap-4">
          {/* Left: Brand + Active Destination Pill */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="hidden md:flex items-center gap-2.5 pr-3.5 border-r border-editorial-sand shrink-0">
              <div className="w-8 h-8 rounded-full bg-editorial-navy text-editorial-goldLight flex items-center justify-center">
                <Compass className="w-4 h-4" />
              </div>
              <span className="font-serif text-xl font-bold tracking-tight text-editorial-navy">
                ATLAS
              </span>
            </div>

            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              className="group flex items-center gap-2.5 pl-1.5 pr-3 py-1 rounded-full bg-white hover:bg-editorial-cream border border-editorial-sand transition-all shadow-sm min-w-0"
            >
              <img
                src={activeDest.cardImageUrl}
                alt={activeDest.name}
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover shrink-0 ring-2 ring-editorial-gold/40"
              />
              <div className="text-left min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] uppercase tracking-wider font-bold text-editorial-terracotta truncate">
                    {activeDest.country}
                  </span>
                  <span className="text-[10px] text-editorial-slate hidden xs:inline">
                    ·
                  </span>
                  <span className="font-mono text-[10px] sm:text-[11px] font-bold text-editorial-navy">
                    {activeBudget ? formatBRL(activeBudget.totalBRL) : ''}
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-editorial-ink truncate max-w-[155px] sm:max-w-[240px]">
                  {activeDest.name}
                </p>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-editorial-slate shrink-0 transition-transform duration-300 ${
                  drawerOpen ? 'rotate-180 text-editorial-navy' : ''
                }`}
              />
            </button>
          </div>

          {/* Center Desktop Navigation */}
          <nav className="hidden lg:flex items-center bg-editorial-cream/90 p-1.5 rounded-full border border-editorial-sand">
            {navItems.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onChangeView(item.id);
                    setDrawerOpen(false);
                  }}
                  className={`px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-2 transition-all ${
                    isActive
                      ? 'bg-editorial-navy text-white shadow-sm'
                      : 'text-editorial-slate hover:text-editorial-ink'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right: Budget Pill + Reset */}
          <div className="flex items-center gap-2 shrink-0">
            {activeBudget && (
              <button
                type="button"
                onClick={() => onChangeView('orcamento')}
                className={`flex flex-col items-end px-2.5 sm:px-3.5 py-1 rounded-xl sm:rounded-2xl border transition-colors ${
                  activeBudget.isOverBudget
                    ? 'bg-rose-50 border-rose-200 text-rose-900'
                    : 'bg-white border-editorial-sand'
                }`}
              >
                <span className="text-[9px] sm:text-[10px] uppercase tracking-wider text-editorial-slate font-mono">
                  12x {formatBRL(activeBudget.installments.x12)}
                </span>
                <span
                  className={`hidden sm:block font-mono text-xs font-bold ${
                    activeBudget.isOverBudget
                      ? 'text-rose-600'
                      : 'text-editorial-navy'
                  }`}
                >
                  Total: {formatBRL(activeBudget.totalBRL)}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={onResetCurrent}
              title="Restaurar roteiro original deste destino"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-editorial-slate hover:text-editorial-navy bg-white border border-editorial-sand"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Expandable Destination Switcher Sheet (Scrollable on Mobile, 5-Grid on Desktop) */}
        <AnimatePresence>
          {drawerOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setDrawerOpen(false)}
                className="fixed inset-0 top-[60px] sm:top-[72px] bg-black/45 backdrop-blur-xs z-30"
              />
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="absolute inset-x-0 top-full max-h-[80dvh] overflow-y-auto bg-editorial-paper border-b border-editorial-sand shadow-2xl z-40 py-5 px-4 sm:px-8"
              >
                <div className="max-w-[1480px] mx-auto">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.18em] font-bold text-editorial-gold">
                        Trocar Destino Internacional (Saída GIG)
                      </span>
                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-editorial-navy">
                        5 Roteiros para 2 Adultos até R$ 12.000
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setDrawerOpen(false)}
                      className="w-8 h-8 rounded-full bg-editorial-cream flex items-center justify-center text-editorial-ink"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
                    {destinations.map((dest, idx) => {
                      const b = budgetsByDestId[dest.id];
                      const isSelected = dest.id === activeDestId;
                      const isRG = dest.documentRequirement === 'RG_MERCOSUL';

                      return (
                        <button
                          key={dest.id}
                          type="button"
                          onClick={() => {
                            onSelectDestination(dest.id);
                            if (activeView === 'comparativo') {
                              onChangeView('atmosfera');
                            }
                            setDrawerOpen(false);
                          }}
                          className={`group rounded-2xl overflow-hidden text-left border-2 transition-all flex sm:flex-col bg-white ${
                            isSelected
                              ? 'border-editorial-navy ring-2 ring-editorial-gold/40 shadow-md'
                              : 'border-editorial-sand/70 hover:border-editorial-gold'
                          }`}
                        >
                          {/* Photo: Left square on mobile, Top cover on tablet/desktop */}
                          <div className="relative w-28 sm:w-full h-28 sm:h-36 overflow-hidden bg-editorial-sand shrink-0">
                            <img
                              src={dest.heroImageUrl}
                              alt={dest.name}
                              className="w-full h-full object-cover"
                            />
                            <div className="hidden sm:block absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                            <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-black/60 text-[10px] font-mono text-white">
                              0{idx + 1}
                            </span>
                            {isSelected && (
                              <span className="absolute top-2 right-2 w-5 h-5 rounded-full bg-editorial-gold text-editorial-ink flex items-center justify-center">
                                <Check className="w-3 h-3" />
                              </span>
                            )}
                          </div>

                          <div className="p-3 flex-1 flex flex-col justify-between min-w-0">
                            <div>
                              <span className="text-[10px] uppercase tracking-wider font-bold text-editorial-terracotta block">
                                {dest.country} · {dest.durationDays} dias
                              </span>
                              <h4 className="font-serif text-base sm:text-lg font-bold text-editorial-navy leading-tight truncate sm:whitespace-normal">
                                {dest.name}
                              </h4>
                              <p className="text-[11px] text-editorial-slate truncate mt-0.5">
                                {dest.travelStyle}
                              </p>
                            </div>

                            <div className="flex items-center justify-between pt-2 mt-2 border-t border-editorial-sand/60">
                              <span className="font-mono text-xs sm:text-sm font-bold text-editorial-navy">
                                {b ? formatBRL(b.totalBRL) : ''}
                              </span>
                              <span
                                className={`inline-flex items-center gap-0.5 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                  isRG
                                    ? 'bg-emerald-50 text-emerald-800'
                                    : 'bg-amber-50 text-amber-900'
                                }`}
                              >
                                {isRG ? (
                                  <>
                                    <ShieldCheck className="w-3 h-3" />
                                    Só RG
                                  </>
                                ) : (
                                  <>
                                    <FileCheck2 className="w-3 h-3" />
                                    Passaporte
                                  </>
                                )}
                              </span>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile-First Fixed Bottom Thumb Tab Bar (iOS / Android Native App Pattern) */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur-xl border-t border-editorial-sand pb-safe shadow-[0_-8px_24px_rgba(20,23,31,0.08)]">
        <div className="grid grid-cols-4 h-14">
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onChangeView(item.id);
                  setDrawerOpen(false);
                }}
                className={`flex flex-col items-center justify-center gap-0.5 transition-colors ${
                  isActive
                    ? 'text-editorial-navy font-bold'
                    : 'text-editorial-slate font-medium'
                }`}
              >
                <span
                  className={`px-3.5 py-1 rounded-full transition-colors ${
                    isActive
                      ? 'bg-editorial-gold/30 text-editorial-navy'
                      : 'text-editorial-slate'
                  }`}
                >
                  {item.icon}
                </span>
                <span className="text-[10px] tracking-tight">
                  {item.mobileLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
