import { BOZIC } from "@/data/bozic";

// Božićna tema. Sve je skriveno (display: none) dok skripta ne postavi
// <html data-bozic="bozic|godina">; izgled i pokret su u bozic.css.
// Serverske komponente: ne dodaju ništa u JavaScript koji se šalje pregledniku.

// Radi prije prvog iscrtavanja, pa nema treptanja ni pomicanja sadržaja.
// Datum gleda preglednik posjetitelja (stranica je statična, pa bi datum s
// builda ostao zapamćen). Nakon učitavanja postavi data-bozic-go: tek tada
// se preuzmu crteži snijega i lampica, da ne usporavaju prvi prikaz.
// Isti skript sluša i gumb za gašenje snijega.
const SCRIPT = `(function(){var h=document.documentElement,K="tm-snijeg",m=${JSON.stringify(BOZIC.mode)},f=${BOZIC.from},t=${BOZIC.to},n=${BOZIC.newYearFrom},d=new Date(),k=(d.getMonth()+1)*100+d.getDate(),q=/[?&]bozic=(on|off|godina)/.exec(location.search);if(q)m=q[1];if(m==="off")return;var s=f>t?k>=f||k<=t:k>=f&&k<=t;if(m==="auto"&&!s)return;h.setAttribute("data-bozic",m==="godina"||(s&&(k>=n||k<=t))?"godina":"bozic");try{if(localStorage.getItem(K)==="off")h.setAttribute("data-snijeg","off")}catch(e){}addEventListener("load",function(){setTimeout(function(){h.setAttribute("data-bozic-go","")},0)});document.addEventListener("click",function(e){if(!e.target.closest||!e.target.closest("[data-snijeg-gumb]"))return;var o=h.getAttribute("data-snijeg")==="off";if(o)h.removeAttribute("data-snijeg");else h.setAttribute("data-snijeg","off");try{localStorage.setItem(K,o?"on":"off")}catch(e){}})})();`;

/** Skripta + snijeg iza sadržaja. Mora biti prvo na stranici. */
export function BozicStart() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />
      {/* tri sloja snijega: daleki, srednji, bliski (dubina) */}
      <div aria-hidden className="bz bz-snow">
        <i />
        <i />
        <i />
      </div>
    </>
  );
}

/** Lampice koje vise ispod zaglavlja. */
export function BozicLampice() {
  return (
    <div aria-hidden className="bz bz-lights">
      <i />
      <i />
    </div>
  );
}

/** Čestitka i gumb za gašenje snijega i treperenja. */
export function BozicCestitka() {
  return (
    <div className="bz bz-greeting">
      <p>
        <span className="bz-if-bozic">{BOZIC.greeting}</span>
        <span className="bz-if-godina">{BOZIC.greetingNewYear}</span>
      </p>
      <button type="button" data-snijeg-gumb="">
        <span className="bz-if-snow">Zaustavi snijeg</span>
        <span className="bz-if-nosnow">Pusti snijeg</span>
      </button>
    </div>
  );
}

/** Zimski prizor iznad footera: istarski gradić na brdu, borovi i jelka. */
export function BozicPrizor() {
  return (
    <div aria-hidden className="bz bz-scene">
      {/* lazy: učita se tek kad se posjetitelj približi dnu, i samo u sezoni */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/bozic/prizor.svg" alt="" width={1440} height={260} loading="lazy" decoding="async" />
    </div>
  );
}
