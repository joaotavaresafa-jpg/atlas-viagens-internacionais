import React, { useMemo, useState } from 'react';
import {
  ArrowUpDown,
  ShieldCheck,
  FileCheck2,
  ArrowRight,
  Plane,
  Calendar,
} from 'lucide-react';
import { Destination } from '../types/travel';
import { BudgetBreakdownResult, formatBRL } from '../utils/budget';
import { MAX_COUPLE_BUDGET_BRL } from '../data/constants';

interface ComparisonTableSectionProps {
  destinations: Destination[];
  budgetsByDestId: Record<string, BudgetBreakdownResult>;
  activeDestId: string;
  onSelectAndExplore: (destId: string) => void;
}

type SortField = 'total' | 'parcela12' | 'avista' | 'style';

export const ComparisonTableSection: React.FC<ComparisonTableSectionProps> = ({
  destinations,
  budgetsByDestId,
  activeDestId,
  onSelectAndExplore,
}) => {
  const [sortBy, setSortBy] = useState<SortField>('total');
  const [docFilter, setDocFilter] = useState<'ALL' | 'RG' | 'PASSPORT'>('ALL');

  const sortedDestinations = useMemo(() => {
    return [...destinations]
      .filter((d) => {
        if (docFilter === 'RG') return d.documentRequirement === 'RG_MERCOSUL';
        if (docFilter === 'PASSPORT')
          return d.documentRequirement === 'PASSAPORTE_OBRIGATORIO';
        return true;
      })
      .sort((a, b) => {
        const ba = budgetsByDestId[a.id];
        const bb = budgetsByDestId[b.id];
        if (!ba || !bb) return 0;

        if (sortBy === 'total') return ba.totalBRL - bb.totalBRL;
        if (sortBy === 'parcela12')
          return ba.installments.x12 - bb.installments.x12;
        if (sortBy === 'avista') return ba.avistaBRL - bb.avistaBRL;
        return a.travelStyle.localeCompare(b.travelStyle);
      });
  }, [budgetsByDestId, destinations, docFilter, sortBy]);

  return (
    <section className="max-w-[1440px] mx-auto px-4 sm:px-10 py-8 sm:py-12 space-y-6 sm:space-y-10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <span className="text-[11px] uppercase tracking-[0.2em] text-editorial-gold font-bold">
            Comparativo Visual Lado a Lado
          </span>
          <h2 className="font-serif text-2xl sm:text-5xl font-bold text-editorial-navy mt-1">
            Os 5 Destinos Frente a Frente
          </h2>
          <p className="text-xs text-editorial-slate mt-1 sm:hidden">
            Deslize para o lado para comparar os cartões dos destinos.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex rounded-full bg-editorial-cream p-1 border border-editorial-sand text-xs overflow-x-auto no-scrollbar">
            <button
              type="button"
              onClick={() => setDocFilter('ALL')}
              className={`px-3.5 py-1.5 rounded-full font-semibold whitespace-nowrap ${
                docFilter === 'ALL'
                  ? 'bg-editorial-navy text-white'
                  : 'text-editorial-slate'
              }`}
            >
              Todos (5)
            </button>
            <button
              type="button"
              onClick={() => setDocFilter('RG')}
              className={`px-3.5 py-1.5 rounded-full font-semibold whitespace-nowrap ${
                docFilter === 'RG'
                  ? 'bg-editorial-navy text-white'
                  : 'text-editorial-slate'
              }`}
            >
              Só RG (3)
            </button>
            <button
              type="button"
              onClick={() => setDocFilter('PASSPORT')}
              className={`px-3.5 py-1.5 rounded-full font-semibold whitespace-nowrap ${
                docFilter === 'PASSPORT'
                  ? 'bg-editorial-navy text-white'
                  : 'text-editorial-slate'
              }`}
            >
              Passaporte (2)
            </button>
          </div>

          <div className="inline-flex items-center gap-2 bg-white px-3.5 py-2 rounded-full border border-editorial-sand text-xs">
            <ArrowUpDown className="w-3.5 h-3.5 text-editorial-gold shrink-0" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortField)}
              className="font-semibold text-editorial-navy bg-transparent focus:outline-none"
            >
              <option value="total">Menor Preço Total</option>
              <option value="parcela12">Menor Parcela 12x</option>
              <option value="avista">Menor Valor À Vista</option>
              <option value="style">Estilo de Viagem</option>
            </select>
          </div>
        </div>
      </div>

      {/* Mobile Swipeable Snap Carousel -> Desktop 5-Column Grid */}
      <div className="flex md:grid md:grid-cols-2 xl:grid-cols-5 gap-4 sm:gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-3">
        {sortedDestinations.map((dest) => {
          const b = budgetsByDestId[dest.id];
          const isCurrent = dest.id === activeDestId;
          const isRG = dest.documentRequirement === 'RG_MERCOSUL';
          const pct = Math.min(
            100,
            (b.totalBRL / MAX_COUPLE_BUDGET_BRL) * 100
          );

          return (
            <div
              key={dest.id}
              className={`snap-center shrink-0 w-[82vw] sm:w-[320px] md:w-auto group rounded-3xl overflow-hidden bg-white border-2 transition-all flex flex-col justify-between ${
                isCurrent
                  ? 'border-editorial-navy ring-4 ring-editorial-gold/30 shadow-editorial-lg'
                  : 'border-editorial-sand/80 hover:border-editorial-gold shadow-sm'
              }`}
            >
              <div>
                <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-editorial-navy">
                  <img
                    src={dest.heroImageUrl}
                    alt={dest.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                  <span
                    className={`absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold backdrop-blur-md ${
                      isRG
                        ? 'bg-emerald-500/85 text-white'
                        : 'bg-amber-500/90 text-white'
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
                        Passaporte Incluso
                      </>
                    )}
                  </span>

                  <div className="absolute bottom-3 left-4 right-4">
                    <span className="text-[10px] uppercase tracking-widest text-editorial-goldLight font-bold">
                      {dest.country}
                    </span>
                    <h3 className="font-serif text-xl font-bold text-white leading-tight mt-0.5">
                      {dest.name}
                    </h3>
                  </div>
                </div>

                <div className="p-5 space-y-4">
                  <span className="inline-block px-2.5 py-1 rounded-full bg-editorial-cream text-[11px] font-semibold text-editorial-navy">
                    {dest.travelStyle}
                  </span>

                  <div>
                    <span className="text-[11px] text-editorial-slate block">
                      Total Casal ({dest.durationDays}d/{dest.durationNights}n)
                    </span>
                    <div className="font-mono text-2xl font-bold text-editorial-navy">
                      {formatBRL(b.totalBRL)}
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-editorial-cream mt-2 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          b.isOverBudget ? 'bg-rose-500' : 'bg-editorial-sage'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>

                  <div className="pt-3 border-t border-editorial-sand/70 space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-editorial-slate">Cartão 12x:</span>
                      <span className="font-mono font-bold text-editorial-navy">
                        {formatBRL(b.installments.x12)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-editorial-slate">Cartão 10x:</span>
                      <span className="font-mono text-editorial-ink">
                        {formatBRL(b.installments.x10)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-editorial-slate">À Vista:</span>
                      <span className="font-mono font-semibold text-editorial-sage">
                        {formatBRL(b.avistaBRL)}
                      </span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-editorial-sand/70 space-y-1.5 text-xs text-editorial-slate">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-editorial-terracotta shrink-0" />
                      <span className="text-editorial-ink font-medium truncate">
                        {dest.bestMonthWindow}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Plane className="w-3.5 h-3.5 text-editorial-navy shrink-0" />
                      <span className="truncate">{dest.flightTimeFromGIG}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-5 pt-0">
                <button
                  type="button"
                  onClick={() => onSelectAndExplore(dest.id)}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-2xl bg-editorial-navy text-white text-xs font-bold"
                >
                  Explorar Lugar
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
