import {
  Destination,
  DestinationUserCustomization,
  ItineraryStop,
} from '../types/travel';
import {
  MAX_COUPLE_BUDGET_BRL,
  PF_PASSPORT_COUPLE_FEE_BRL,
} from '../data/constants';

export interface BudgetBreakdownResult {
  totalBRL: number;
  parcelavelBRL: number;
  avistaBRL: number;
  remainingFromCeilingBRL: number;
  exceededCeilingBRL: number;
  isOverBudget: boolean;
  percentOfCeiling: number;
  passportFeeIncludedBRL: number;
  isPassportMandatory: boolean;
  installments: {
    x6: number;
    x10: number;
    x12: number;
  };
  categories: {
    voos: number;
    hospedagem: number;
    alimentacao: number;
    passeios: number;
    transporteLocal: number;
    documentacaoESeguro: number;
  };
}

export function getDefaultCustomization(
  destination: Destination
): DestinationUserCustomization {
  return {
    selectedHotelTier: destination.defaultHotelTier,
    emitOptionalPassports: false,
    disabledStopIds: destination.days
      .flatMap((d) => d.stops)
      .filter((s) => s.defaultEnabled === false)
      .map((s) => s.id),
    enabledOptionalExpIds: destination.optionalExperiences
      .filter((e) => e.defaultIncluded)
      .map((e) => e.id),
    customStops: [],
  };
}

export function getActiveStopsForDestination(
  destination: Destination,
  customization: DestinationUserCustomization
): ItineraryStop[] {
  const disabledSet = new Set(customization.disabledStopIds);
  const baseStops = destination.days
    .flatMap((d) => d.stops)
    .filter((s) => !disabledSet.has(s.id));

  const customActive = customization.customStops.filter(
    (s) => !disabledSet.has(s.id)
  );

  return [...baseStops, ...customActive].sort((a, b) => {
    if (a.day !== b.day) return a.day - b.day;
    return a.orderInDay - b.orderInDay;
  });
}

export function calculateDestinationBudget(
  destination: Destination,
  customization: DestinationUserCustomization
): BudgetBreakdownResult {
  const hotel = destination.hotels[customization.selectedHotelTier];
  const base = destination.baseCosts;

  const isPassportMandatory =
    destination.documentRequirement === 'PASSAPORTE_OBRIGATORIO';
  const includePassports =
    isPassportMandatory || customization.emitOptionalPassports;
  const passportFeeIncludedBRL = includePassports
    ? PF_PASSPORT_COUPLE_FEE_BRL
    : 0;

  const activeStops = getActiveStopsForDestination(destination, customization);
  const enabledExpSet = new Set(customization.enabledOptionalExpIds);
  const activeOptionalExps = destination.optionalExperiences.filter((e) =>
    enabledExpSet.has(e.id)
  );

  let stopsParcelavel = 0;
  let stopsAvista = 0;
  let stopsFood = 0;
  let stopsAttractions = 0;
  let stopsTransport = 0;

  for (const stop of activeStops) {
    if (stop.coupleCostBRL <= 0) continue;

    if (stop.paymentType === 'parcelavel') {
      stopsParcelavel += stop.coupleCostBRL;
    } else {
      stopsAvista += stop.coupleCostBRL;
    }

    if (stop.category === 'restaurante') {
      stopsFood += stop.coupleCostBRL;
    } else if (stop.category === 'transporte') {
      stopsTransport += stop.coupleCostBRL;
    } else if (stop.category === 'atracao') {
      stopsAttractions += stop.coupleCostBRL;
    } else if (stop.category === 'hotel') {
      // Custom extra hotel stop if added by user
      stopsAttractions += stop.coupleCostBRL;
    }
  }

  let optParcelavel = 0;
  let optAvista = 0;
  for (const exp of activeOptionalExps) {
    if (exp.paymentType === 'parcelavel') {
      optParcelavel += exp.coupleCostBRL;
    } else {
      optAvista += exp.coupleCostBRL;
    }
  }

  const parcelavelBRL =
    base.flightsCoupleBRL +
    hotel.totalCoupleBRL +
    base.insuranceCoupleBRL +
    stopsParcelavel +
    optParcelavel;

  const avistaBRL =
    passportFeeIncludedBRL +
    base.airportTransferCoupleBRL +
    base.localTransportBaseCoupleBRL +
    base.foodBaseCoupleBRL +
    base.entryTaxesAndFeesCoupleBRL +
    base.emergencyReserveCoupleBRL +
    stopsAvista +
    optAvista;

  const totalBRL = parcelavelBRL + avistaBRL;
  const remainingFromCeilingBRL = Math.max(0, MAX_COUPLE_BUDGET_BRL - totalBRL);
  const exceededCeilingBRL = Math.max(0, totalBRL - MAX_COUPLE_BUDGET_BRL);
  const isOverBudget = totalBRL > MAX_COUPLE_BUDGET_BRL;
  const percentOfCeiling = (totalBRL / MAX_COUPLE_BUDGET_BRL) * 100;

  const voos = base.flightsCoupleBRL;
  const hospedagem = hotel.totalCoupleBRL;
  const alimentacao = base.foodBaseCoupleBRL + stopsFood;
  const passeios = stopsAttractions + optParcelavel + optAvista;
  const transporteLocal =
    base.airportTransferCoupleBRL +
    base.localTransportBaseCoupleBRL +
    stopsTransport;
  const documentacaoESeguro =
    passportFeeIncludedBRL +
    base.insuranceCoupleBRL +
    base.entryTaxesAndFeesCoupleBRL +
    base.emergencyReserveCoupleBRL;

  return {
    totalBRL,
    parcelavelBRL,
    avistaBRL,
    remainingFromCeilingBRL,
    exceededCeilingBRL,
    isOverBudget,
    percentOfCeiling,
    passportFeeIncludedBRL,
    isPassportMandatory,
    installments: {
      x6: parcelavelBRL / 6,
      x10: parcelavelBRL / 10,
      x12: parcelavelBRL / 12,
    },
    categories: {
      voos,
      hospedagem,
      alimentacao,
      passeios,
      transporteLocal,
      documentacaoESeguro,
    },
  };
}

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}
