import localFont from "next/font/local";

// Font cijele TM stranice (Geist, debljine 400–700). Datoteka sadrži samo znakove
// koji nam trebaju — hrvatski, engleski, njemački i talijanski — pa ima 15 KB
// umjesto 45 KB i učita se u jednom zahtjevu. Znak kojeg nema u datoteci prikaže
// se u sistemskom fontu. Kako je napravljena: README, "Izgled glavne stranice".
export const geist = localFont({
  src: "./geist-tm.woff2",
  variable: "--font-geist",
  weight: "400 700",
  display: "swap",
});
