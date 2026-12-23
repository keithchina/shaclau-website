/*
  Indicative subdivision rates (KES) for the two kinds of quotation.
  Update the figures here: the plot planner and the cost table both use them.
*/
export type QuoteType = 'cadastral' | 'general';

/** How many times an item is charged */
type Charged =
  | 'once'
  | 'portion' // every new portion
  | 'transferred' // every portion transferred to a new owner
  | 'kept'; // every portion the owner keeps

type RateItem = { name: string; detail: string; rate: number; charged: Charged };

const cadastral: RateItem[] = [
  { name: 'Official search', detail: 'Confirms ownership and any restrictions at the land registry', rate: 2000, charged: 'once' },
  { name: 'Subdivision scheme plan', detail: 'The proposed layout of the new portions', rate: 10000, charged: 'portion' },
  { name: 'Physical planning approval', detail: 'County planning approval of the scheme', rate: 15000, charged: 'portion' },
  { name: 'Ground truthing and survey', detail: 'Field survey and placing beacons on the ground', rate: 50000, charged: 'portion' },
  { name: 'Processing at Survey of Kenya', detail: 'Submission and checking of the survey at the Director of Surveys', rate: 60000, charged: 'portion' },
  { name: 'Form 4 printing', detail: 'Printing of the Form 4 documents', rate: 6000, charged: 'portion' },
  { name: 'Cadastral file preparation', detail: 'Compiling the survey records and computations', rate: 30000, charged: 'portion' },
  { name: 'Land Control Board approval', detail: 'Consent to subdivide from the Land Control Board', rate: 5000, charged: 'portion' },
  { name: 'County and national government approval', detail: 'Final approvals from both levels of government', rate: 15000, charged: 'portion' },
  { name: 'Miscellaneous expenses', detail: 'Transport, printing and other incidentals', rate: 10000, charged: 'portion' },
];

const generalSubdivision: RateItem[] = [
  { name: 'Official search', detail: 'Confirms ownership and any restrictions at the land registry', rate: 2000, charged: 'once' },
  { name: 'Survey fees', detail: 'Field survey of the new portions', rate: 5000, charged: 'portion' },
  { name: 'Subdivision scheme plan', detail: 'The proposed layout of the new portions', rate: 3500, charged: 'portion' },
  { name: 'Land Control Board consent', detail: 'Consent to subdivide', rate: 10000, charged: 'once' },
  { name: 'Map amendment', detail: 'Adding the new portions to the registry map', rate: 5200, charged: 'portion' },
  { name: 'Physical planning approval', detail: 'County planning approval of the scheme', rate: 4500, charged: 'portion' },
  { name: 'Registration of new numbers', detail: 'New parcel numbers for the portions', rate: 2000, charged: 'portion' },
  { name: 'New titles', detail: 'For portions that stay with the current owner', rate: 2500, charged: 'kept' },
  { name: 'Conveyancing fees', detail: 'Legal paperwork for the subdivision', rate: 5000, charged: 'portion' },
];

const generalTransfer: RateItem[] = [
  { name: 'Official search', detail: 'A search for each portion being transferred', rate: 2000, charged: 'transferred' },
  { name: 'Land Control Board consent', detail: 'Consent to transfer', rate: 10000, charged: 'transferred' },
  { name: 'Transfer forms (LRA 33)', detail: 'Preparing the transfer documents', rate: 3000, charged: 'transferred' },
  { name: 'Spousal consent', detail: 'Consent of the owner’s spouse to each transfer', rate: 2000, charged: 'transferred' },
  { name: 'Title deeds', detail: 'Titles in the new owners’ names', rate: 3500, charged: 'transferred' },
  { name: 'Conveyancing fees', detail: 'Legal paperwork for the transfers', rate: 10000, charged: 'transferred' },
];

export const MIN_PORTIONS = 2;
export const MAX_PORTIONS = 50;

export const clampPortions = (n: number) =>
  Math.min(MAX_PORTIONS, Math.max(MIN_PORTIONS, Math.round(n) || MIN_PORTIONS));

export const kes = (n: number) => `KES ${n.toLocaleString('en-US')}`;

/** Builds the itemised estimate. With transfer, the owner keeps one portion and the rest change hands. */
export function buildQuote(type: QuoteType, portions: number, withTransfer: boolean) {
  const transferred = type === 'general' && withTransfer ? portions - 1 : 0;
  const quantity: Record<Charged, number> = {
    once: 1,
    portion: portions,
    transferred,
    kept: portions - transferred,
  };
  const stage = (title: string, items: RateItem[]) => {
    const lines = items.map((i) => ({ ...i, qty: quantity[i.charged], amount: i.rate * quantity[i.charged] }));
    return { title, lines, subtotal: lines.reduce((sum, l) => sum + l.amount, 0) };
  };
  const stages =
    type === 'cadastral'
      ? [stage(`Subdivision into ${portions} portions`, cadastral)]
      : [
          stage(`Subdivision into ${portions} portions`, generalSubdivision),
          ...(transferred
            ? [stage(`Transfer of ${transferred} ${transferred === 1 ? 'portion' : 'portions'}`, generalTransfer)]
            : []),
        ];
  return { stages, transferred, total: stages.reduce((sum, s) => sum + s.subtotal, 0) };
}
