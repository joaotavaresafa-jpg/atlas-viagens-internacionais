import React, { useState } from 'react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import {
  CreditCard,
  Banknote,
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Plane,
  Shield,
  FileBadge,
  Check,
} from 'lucide-react';
import {
  Destination,
  DestinationUserCustomization,
  HotelTierId,
} from '../types/travel';
import { BudgetBreakdownResult, formatBRL } from '../utils/budget';
import {
  ANVISA_CIVP_OFFICIAL_URL,
  MAX_COUPLE_BUDGET_BRL,
  PF_PASSPORT_COUPLE_FEE_BRL,
  PF_PASSPORT_OFFICIAL_URL,
} from '../data/constants';

interface FinancialSimulatorProps {
  destination: Destination;
  customization: DestinationUserCustomization;
  budget: BudgetBreakdownResult;
  onSelectHotelTier: (tier: HotelTierId) => void;
  onToggleOptionalPassports: () => void;
  onToggleOptionalExperience: (expId: string) => void;
}

const CHART_COLORS = [
  '#151F46',
  '#C5A059',
  '#B85D3B',
  '#3D6B58',
  '#4E7A94',
  '#7B6A8D',
];

export const FinancialSimulator: React.FC<FinancialSimulatorProps> = ({
  destination,
  customization,
  budget,
  onSelectHotelTier,
  onToggleOptionalPassports,
  onToggleOptionalExperience,
}) => {
  const [installmentMonths, setInstallmentMonths] = useState<6 | 10 | 12>(12);

  const monthlyValue =
    installmentMonths === 6
      ? budget.installments.x6
      : installmentMonths === 10
      ? budget.installments.x10
      : budget.installments.x12;

  const chartData = [
    { name: 'Voos (GIG)', value: budget.categories.voos },
    { name: 'Hospedagem', value: budget.categories.hospedagem },
    { name: 'Alimentação', value: budget.categories.alimentacao },
    { name: 'Experiências', value: budget.categories.passeios },
    { name: 'Transporte Local', value: budget.categories.transporteLocal },
    {
      name: 'Documentação & Seguro',
      value: budget.categories.documentacaoESeguro,
    },
  ];

  const progressWidth = Math.min(100, Math.max(0, budget.percentOfCeiling));
  const enabledExpSet = new Set(customization.enabledOptionalExpIds);

  return (
    <section className="max-w-[1400px] mx-auto px-4 sm:px-10 py-6 sm:py-12 space-y-10 sm:space-y-16">
      {/* 1. Spacious Financial Command Bar */}
      <div className="bg-editorial-navy text-white rounded-3xl sm:rounded-[32px] p-5 sm:p-10 shadow-editorial-lg">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Total & Ceiling Bar */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="text-xs uppercase tracking-[0.2em] text-editorial-goldLight font-bold">
                Total Casal · {destination.country}
              </span>
              <span
                className={`inline-flex items-center gap-1 px-3 py-0.5 rounded-full text-xs font-bold ${
                  budget.isOverBudget
                    ? 'bg-rose-500/25 text-rose-200'
                    : 'bg-emerald-500/25 text-emerald-200'
                }`}
              >
                {budget.isOverBudget ? (
                  <>
                    <AlertTriangle className="w-3.5 h-3.5" />
                    Acima de R$ 12k
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Dentro do Teto
                  </>
                )}
              </span>
            </div>

            <div className="font-mono text-4xl sm:text-5xl font-bold tracking-tight">
              {formatBRL(budget.totalBRL)}
            </div>

            <div className="space-y-2 pt-1">
              <div className="w-full h-2.5 rounded-full bg-white/15 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    budget.isOverBudget ? 'bg-rose-400' : 'bg-editorial-gold'
                  }`}
                  style={{ width: `${progressWidth}%` }}
                />
              </div>
              <p className="text-xs text-white/75">
                {budget.isOverBudget
                  ? `Excedeu ${formatBRL(
                      budget.exceededCeilingBRL
                    )} sobre o limite de ${formatBRL(MAX_COUPLE_BUDGET_BRL)}`
                  : `Folga de ${formatBRL(
                      budget.remainingFromCeilingBRL
                    )} abaixo do teto de R$ 12.000,00 (${formatBRL(
                      budget.totalBRL / 2
                    )}/pessoa)`}
              </p>
            </div>
          </div>

          {/* Parcelado vs À Vista Spacious Split */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/15 space-y-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-editorial-goldLight font-bold">
                  <CreditCard className="w-4 h-4" />
                  No Cartão
                </span>
                <div className="inline-flex rounded-full bg-black/30 p-0.5">
                  {([6, 10, 12] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setInstallmentMonths(m)}
                      className={`px-2.5 py-1 rounded-full text-xs font-mono font-bold transition-colors ${
                        installmentMonths === m
                          ? 'bg-editorial-gold text-editorial-ink'
                          : 'text-white/70 hover:text-white'
                      }`}
                    >
                      {m}x
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="font-mono text-2xl sm:text-3xl font-bold text-white">
                  {installmentMonths}x {formatBRL(monthlyValue)}
                </div>
                <p className="text-xs text-white/70 mt-1">
                  Total parcelável: {formatBRL(budget.parcelavelBRL)} (voos, hotel, seguro e tours online)
                </p>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/15 flex flex-col justify-between space-y-4">
              <div>
                <span className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-emerald-200 font-bold">
                  <Banknote className="w-4 h-4" />
                  À Vista / No Destino
                </span>
                <div className="font-mono text-2xl sm:text-3xl font-bold text-white mt-3">
                  {formatBRL(budget.avistaBRL)}
                </div>
                <p className="text-xs text-white/70 mt-1">
                  Gastronomia, transporte local, entradas, reserva e documentação
                </p>
              </div>

              {/* Clean Passport Toggle right inside À Vista */}
              {budget.isPassportMandatory ? (
                <div className="pt-3 border-t border-white/15 flex items-center justify-between text-xs text-amber-200">
                  <span className="inline-flex items-center gap-1.5 font-semibold">
                    <FileBadge className="w-3.5 h-3.5" />2 Passaportes PF inclusos
                  </span>
                  <span className="font-mono font-bold">
                    {formatBRL(PF_PASSPORT_COUPLE_FEE_BRL)}
                  </span>
                </div>
              ) : (
                <div className="pt-3 border-t border-white/15 flex items-center justify-between text-xs">
                  <span className="text-white/85">
                    Incluir 2 Passaportes PF (+R$ 514,50)?
                  </span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={customization.emitOptionalPassports}
                    onClick={onToggleOptionalPassports}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                      customization.emitOptionalPassports
                        ? 'bg-editorial-gold'
                        : 'bg-white/25'
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition ${
                        customization.emitOptionalPassports
                          ? 'translate-x-5'
                          : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 2. Spacious Hotel Curated Selection (Big Visual Cards) */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-editorial-gold font-bold">
              Onde Ficar · {destination.durationNights} Noites
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-editorial-navy mt-1">
              Escolha o Estilo da Sua Hospedagem
            </h2>
          </div>
          <span className="text-xs text-editorial-slate">
            Clique em um card para recalcular o orçamento e atualizar a base no mapa
          </span>
        </div>

        <div className="flex md:grid md:grid-cols-3 gap-4 sm:gap-7 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2">
          {(['economica', 'recomendada', 'boutique'] as HotelTierId[]).map(
            (tierKey) => {
              const hotel = destination.hotels[tierKey];
              const isSelected = customization.selectedHotelTier === tierKey;
              const currentCost =
                destination.hotels[customization.selectedHotelTier]
                  .totalCoupleBRL;
              const diff = hotel.totalCoupleBRL - currentCost;

              return (
                <div
                  key={hotel.id}
                  onClick={() => onSelectHotelTier(tierKey)}
                  className={`snap-center shrink-0 w-[84vw] sm:w-[360px] md:w-auto group rounded-3xl overflow-hidden bg-white border-2 transition-all cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'border-editorial-navy ring-4 ring-editorial-gold/30 shadow-editorial-lg'
                      : 'border-editorial-sand/80 hover:border-editorial-gold shadow-sm'
                  }`}
                >
                  <div>
                    <div className="relative h-56 w-full overflow-hidden bg-editorial-sand">
                      <img
                        src={hotel.imageUrl}
                        alt={hotel.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

                      <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[11px] font-bold bg-white/95 text-editorial-navy">
                        {hotel.tierLabel}
                      </span>
                      <span className="absolute top-4 right-4 px-2.5 py-1 rounded-full text-xs font-bold bg-editorial-navy text-editorial-goldLight">
                        {hotel.rating.split('·')[0]}
                      </span>

                      <span className="absolute bottom-3.5 left-4 right-4 text-xs text-white/90 font-medium">
                        {hotel.neighborhood}
                      </span>
                    </div>

                    <div className="p-6 space-y-3">
                      <h3 className="font-serif text-2xl font-bold text-editorial-navy leading-snug">
                        {hotel.name}
                      </h3>
                      <p className="text-xs text-editorial-slate leading-relaxed">
                        {hotel.highlights[0]}. {hotel.highlights[1]}.
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-4 border-t border-editorial-sand/60 space-y-4">
                    <div className="flex items-baseline justify-between">
                      <div>
                        <span className="text-[11px] text-editorial-slate block">
                          Estadia completa casal
                        </span>
                        <span className="font-mono text-2xl font-bold text-editorial-navy">
                          {formatBRL(hotel.totalCoupleBRL)}
                        </span>
                      </div>

                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold ${
                          isSelected
                            ? 'bg-editorial-navy text-white'
                            : diff < 0
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-amber-50 text-amber-800'
                        }`}
                      >
                        {isSelected
                          ? 'Ativo'
                          : diff < 0
                          ? formatBRL(diff)
                          : `+${formatBRL(diff)}`}
                      </span>
                    </div>

                    <div
                      className="grid grid-cols-2 gap-2.5 text-xs"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <a
                        href={hotel.bookingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1 py-2.5 rounded-xl bg-editorial-paper hover:bg-editorial-cream text-editorial-navy font-semibold border border-editorial-sand"
                      >
                        Booking.com
                        <ExternalLink className="w-3 h-3" />
                      </a>
                      <a
                        href={hotel.airbnbAlternativeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1 py-2.5 rounded-xl bg-editorial-paper hover:bg-editorial-cream text-editorial-navy font-semibold border border-editorial-sand"
                      >
                        Airbnb
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              );
            }
          )}
        </div>
      </div>

      {/* 3. Visual Experience Cards (Passeios Extras) */}
      <div className="space-y-6">
        <div>
          <span className="text-xs uppercase tracking-[0.2em] text-editorial-terracotta font-bold">
            Experiências Extras Configuráveis
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-editorial-navy mt-1">
            Personalize Seus Passeios no Destino
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {destination.optionalExperiences.map((exp) => {
            const isActive = enabledExpSet.has(exp.id);
            return (
              <div
                key={exp.id}
                onClick={() => onToggleOptionalExperience(exp.id)}
                className={`group rounded-3xl overflow-hidden bg-white border-2 transition-all cursor-pointer flex flex-col justify-between ${
                  isActive
                    ? 'border-editorial-navy ring-4 ring-editorial-gold/30 shadow-editorial'
                    : 'border-editorial-sand/80 hover:border-editorial-gold shadow-sm'
                }`}
              >
                <div>
                  <div className="relative h-48 w-full overflow-hidden bg-editorial-sand">
                    <img
                      src={exp.imageUrl}
                      alt={exp.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-black/55 backdrop-blur-md text-[11px] text-white font-medium">
                      Dia {exp.daySuggested} · {exp.duration}
                    </span>
                    <span className="absolute bottom-3.5 right-3.5 px-3 py-1 rounded-full bg-white text-editorial-navy font-mono text-xs font-bold shadow">
                      +{formatBRL(exp.coupleCostBRL)}
                    </span>
                  </div>

                  <div className="p-6 space-y-2.5">
                    <h3 className="font-serif text-xl font-bold text-editorial-navy leading-snug">
                      {exp.name}
                    </h3>
                    <p className="text-xs text-editorial-slate leading-relaxed line-clamp-3">
                      {exp.description}
                    </p>
                  </div>
                </div>

                <div
                  className="px-6 pb-6 pt-3 flex items-center justify-between gap-3"
                  onClick={(e) => e.stopPropagation()}
                >
                  <a
                    href={exp.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-editorial-slate hover:text-editorial-navy underline inline-flex items-center gap-1"
                  >
                    Ver passeio
                    <ExternalLink className="w-3 h-3" />
                  </a>

                  <button
                    type="button"
                    onClick={() => onToggleOptionalExperience(exp.id)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-colors ${
                      isActive
                        ? 'bg-editorial-navy text-white'
                        : 'bg-editorial-cream text-editorial-navy hover:bg-editorial-sand'
                    }`}
                  >
                    {isActive && <Check className="w-3.5 h-3.5" />}
                    {isActive ? 'Adicionado' : 'Incluir'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. Clean Analytics & Direct Action Links */}
      <div className="bg-white rounded-3xl border border-editorial-sand p-7 sm:p-10 shadow-sm grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={68}
                outerRadius={98}
                paddingAngle={3}
              >
                {chartData.map((_, idx) => (
                  <Cell
                    key={`cell-${idx}`}
                    fill={CHART_COLORS[idx % CHART_COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip
                formatter={(val: number) => formatBRL(val)}
                contentStyle={{
                  backgroundColor: '#FAF8F5',
                  borderColor: '#E6DFD5',
                  borderRadius: '14px',
                  fontSize: '12px',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-editorial-gold font-bold">
              Composição Transparente
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-editorial-navy">
              Para Onde Vai Cada Real do Casal
            </h3>
          </div>

          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-3 text-sm">
            {chartData.map((item, idx) => (
              <div
                key={item.name}
                className="flex items-center justify-between py-2 border-b border-editorial-sand/60"
              >
                <span className="flex items-center gap-2.5 text-editorial-ink font-medium text-xs">
                  <span
                    className="w-3 h-3 rounded-full shrink-0"
                    style={{ backgroundColor: CHART_COLORS[idx] }}
                  />
                  {item.name}
                </span>
                <span className="font-mono font-bold text-editorial-navy text-xs">
                  {formatBRL(item.value)}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={destination.baseCosts.googleFlightsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-editorial-navy text-white text-xs font-bold hover:bg-editorial-navy/90"
            >
              <Plane className="w-3.5 h-3.5 text-editorial-goldLight" />
              Buscar Passagens GIG ({formatBRL(destination.baseCosts.flightsCoupleBRL)})
            </a>
            <a
              href={destination.baseCosts.insuranceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-editorial-cream text-editorial-navy text-xs font-bold hover:bg-editorial-sand/70"
            >
              <Shield className="w-3.5 h-3.5 text-editorial-sage" />
              Cotar Seguro ({formatBRL(destination.baseCosts.insuranceCoupleBRL)})
            </a>
            <a
              href={PF_PASSPORT_OFFICIAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full text-xs font-semibold text-editorial-slate hover:text-editorial-navy"
            >
              Passaporte PF
              <ExternalLink className="w-3 h-3" />
            </a>
            {budget.isPassportMandatory && (
              <a
                href={ANVISA_CIVP_OFFICIAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full text-xs font-semibold text-editorial-slate hover:text-editorial-navy"
              >
                Certificado ANVISA (SUS)
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
