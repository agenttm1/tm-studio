// ─────────────────────────────────────────────────────────────────────────────
//  BOŽIĆNA TEMA — kad se pali, kad se gasi i što piše.
//  Izgled je u src/app/(site)/bozic.css, dijelovi u src/components/bozic/.
// ─────────────────────────────────────────────────────────────────────────────

export const BOZIC = {
  // "auto" = sama se pali i gasi po datumu, svake godine
  // "on"   = uvijek upaljena, "off" = ugašena
  mode: "auto" as "auto" | "on" | "off",

  // datumi kao MMDD, po satu posjetitelja (uključivo)
  from: 1201, // 1. prosinca
  to: 106, // 6. siječnja (Sveta tri kralja)
  newYearFrom: 1227, // od tada piše novogodišnja čestitka

  greeting: "Sretan Božić i puno gostiju u novoj godini!",
  greetingNewYear: "Sretna Nova godina i puno gostiju u novoj sezoni!",
};

// Pregled izvan sezone: dodaj na adresu ?bozic=on, ?bozic=godina ili ?bozic=off
