// ─────────────────────────────────────────────────────────────────────────────
//  VREMENSKI OGRANIČENA PONUDA (snijeg koji se nakuplja na dnu + cijena u cjeniku)
//
//  Rok je stvaran i isti za sve posjetitelje. Nakon njega se ponuda sama
//  povuče i vrati se redovna cijena. Ne produžuj ga unedogled: odbrojavanje koje
//  se stalno vraća na početak je zavaravanje kupaca (i zakonski problem).
// ─────────────────────────────────────────────────────────────────────────────

export const PONUDA = {
  active: true, // false = ponude nema nigdje
  packageName: "Standard", // mora postojati u PACKAGES (site.ts)
  price: "300 €",
  oldPrice: "od 400 €",
  from: "2026-12-25T00:00:00+01:00", // od tada se računa koliko je snijega palo
  until: "2027-01-07T00:00:00+01:00", // ponoć nakon 6. siječnja
  untilText: "do 6. siječnja",
  name: "Božićna ponuda",
  cta: "Želim ponudu",
};

// Pregled: ?ponuda=on (i izvan roka, bez čekanja) ili ?ponuda=off
