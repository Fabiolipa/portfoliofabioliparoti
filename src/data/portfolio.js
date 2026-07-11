export const categories = [
  { key: 'concerts', label: 'Concerti' },
  { key: 'events', label: 'Eventi' },
  { key: 'street', label: 'Street Photography' },
  { key: 'portraits', label: 'Ritratti' },
];

export const portfolioItems = {
  events: [
    { id: 'evt-1', title: 'Hercules musical' },
    { id: 'evt-2', title: 'Australian Open' },
    { id: 'evt-3', title: 'Spettacolo del fuoco' },
    { id: 'evt-4', title: 'Enrico Brignano' },
  ],
  concerts: [
    { id: 'con-1', title: 'Bianca Atzei' },
    { id: 'con-2', title: 'Francesco Gabbani' },
    { id: 'con-3', title: 'Noemi al piano' },
    { id: 'con-4', title: 'Concerto Bianca Atzei' },
  ],
  street: [
    { id: 'str-1', title: 'Riflessi a Phuket' },
    { id: 'str-2', title: 'Skate a Barcellona' },
    { id: 'str-3', title: 'Pride party, Melbourne' },
    { id: 'str-4', title: 'Writer in Hosier Lane' },
  ],
  portraits: [
    { id: 'por-1', title: 'Ritratto 01' },
    { id: 'por-2', title: "Ritratto 02" },
    { id: 'por-3', title: 'Ritratto 03' },
    { id: 'por-4', title: 'Ritratto 04' },
  ],
};

// The lightbox flattens every category in this fixed DOM order regardless of
// which tab is active, so ± navigation always lands on a stable sequence.
export const DOM_ORDER = ['events', 'concerts', 'street', 'portraits'];

export const flatPortfolio = DOM_ORDER.flatMap((catKey) => {
  const cat = categories.find((c) => c.key === catKey);
  return portfolioItems[catKey].map((item) => ({
    ...item,
    catKey,
    catLabel: cat.label,
  }));
});
