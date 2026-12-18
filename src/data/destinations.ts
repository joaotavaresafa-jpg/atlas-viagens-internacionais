import { Destination } from '../types/travel';
import { chileDestination } from './destinations/chile';
import { argentinaUruguaiDestination } from './destinations/argentinaUruguai';
import { peruDestination } from './destinations/peru';
import { panamaDestination } from './destinations/panama';
import { costaRicaDestination } from './destinations/costaRica';

export const DESTINATIONS: Destination[] = [
  chileDestination,
  argentinaUruguaiDestination,
  peruDestination,
  panamaDestination,
  costaRicaDestination,
];

export {
  MAX_COUPLE_BUDGET_BRL,
  PF_PASSPORT_UNIT_FEE_BRL,
  PF_PASSPORT_COUPLE_FEE_BRL,
  PF_PASSPORT_OFFICIAL_URL,
  ANVISA_CIVP_OFFICIAL_URL,
  VERIFIED_IMAGES,
} from './constants';
