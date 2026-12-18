export type StopCategory = 'hotel' | 'atracao' | 'restaurante' | 'transporte';

export type PeriodOfDay = 'Manhã' | 'Tarde' | 'Noite';

export type DocumentRequirement = 'RG_MERCOSUL' | 'PASSAPORTE_OBRIGATORIO';

export type HotelTierId = 'economica' | 'recomendada' | 'boutique';

export interface ItineraryStop {
  id: string;
  day: number;
  orderInDay: number;
  period: PeriodOfDay;
  name: string;
  category: StopCategory;
  lat: number;
  lng: number;
  duration: string;
  coupleCostBRL: number;
  paymentType: 'parcelavel' | 'avista';
  description: string;
  logisticsTip: string;
  imageUrl: string;
  externalUrl: string;
  externalLabel: string;
  optional?: boolean;
  defaultEnabled?: boolean;
  isCustom?: boolean;
}

export interface DayPlan {
  day: number;
  title: string;
  subtitle: string;
  neighborhoodFocus: string;
  stops: ItineraryStop[];
}

export interface HotelOption {
  id: HotelTierId;
  tierLabel: string;
  badge: string;
  name: string;
  neighborhood: string;
  nights: number;
  totalCoupleBRL: number;
  dailyCoupleBRL: number;
  rating: string;
  highlights: string[];
  lat: number;
  lng: number;
  imageUrl: string;
  bookingUrl: string;
  airbnbAlternativeUrl: string;
}

export interface OptionalExperience {
  id: string;
  name: string;
  duration: string;
  coupleCostBRL: number;
  paymentType: 'parcelavel' | 'avista';
  defaultIncluded: boolean;
  description: string;
  provider: string;
  bookingUrl: string;
  daySuggested: number;
  lat: number;
  lng: number;
  imageUrl: string;
}

export interface BaseCostBreakdown {
  flightsCoupleBRL: number; // Parcelável
  flightDetails: string;
  baggageIncluded: string;
  googleFlightsUrl: string;
  insuranceCoupleBRL: number; // Parcelável
  insuranceDetails: string;
  insuranceUrl: string;
  airportTransferCoupleBRL: number; // À vista
  transferDetails: string;
  localTransportBaseCoupleBRL: number; // À vista (além das paradas)
  foodBaseCoupleBRL: number; // À vista (base complementar às experiências gastronômicas listadas)
  entryTaxesAndFeesCoupleBRL: number; // À vista (taxas obrigatórias de fronteira/parques)
  entryTaxesLabel: string;
  emergencyReserveCoupleBRL: number; // À vista
}

export interface GalleryPhoto {
  url: string;
  caption: string;
  location: string;
}

export interface Destination {
  id: string;
  slug: string;
  name: string;
  country: string;
  regionTag: string;
  travelStyle: string;
  editorialHeadline: string;
  editorialPitch: string;
  whyChoose: string[];
  durationDays: number;
  durationNights: number;
  bestMonthWindow: string; // Entre jun/2027 e jun/2028
  seasonalityRationale: string;
  avgTempC: string;
  currencyName: string;
  exchangeReference: string;
  timezoneDiffRJ: string;
  flightTimeFromGIG: string;
  airlineOptions: string;
  documentRequirement: DocumentRequirement;
  documentExplanation: string;
  vaccineOrVisaNote: string;
  heroImageUrl: string;
  cardImageUrl: string;
  gallery: GalleryPhoto[];
  mapCenter: [number, number];
  mapZoom: number;
  hotels: Record<HotelTierId, HotelOption>;
  defaultHotelTier: HotelTierId;
  optionalExperiences: OptionalExperience[];
  baseCosts: BaseCostBreakdown;
  days: DayPlan[];
}

export interface DestinationUserCustomization {
  selectedHotelTier: HotelTierId;
  emitOptionalPassports: boolean;
  disabledStopIds: string[];
  enabledOptionalExpIds: string[];
  customStops: ItineraryStop[];
}
