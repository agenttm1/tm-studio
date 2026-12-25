import { X } from "lucide-react";
import { PONUDA } from "@/data/ponuda";
import { PACKAGE_EVENT } from "@/lib/packageEvent";

// Snijeg se nakuplja na dnu ekrana i na njemu stoji ponuda s odbrojavanjem.
// Visina nanosa prati stvarno vrijeme: što je bliže kraj ponude, snijega je više.
// Sve je serverski HTML + skripta ispod (bez Reacta u pregledniku); izgled i
// pokret su u ponuda.css. <html data-ponuda> = ponuda traje (cijena u cjeniku),
// <html data-nanos="gore|dolje"> = traka na dnu.
// VAŽNO: skripta smije mijenjati samo <html> i sadržaj [data-sat] (React ga
// zbog dangerouslySetInnerHTML ne provjerava). Svaka druga izmjena prije
// hidratacije natjera React da iznova složi stranicu i obriše temu.

// Poruka u kontakt formi: "Zanima me paket Standard po ponudi …"
const FORM_TEXT = `${PONUDA.packageName} po ponudi „${PONUDA.name}” (${PONUDA.price})`;

const SCRIPT = `(function(){var h=document.documentElement,A=Date.parse("${PONUDA.from}"),Z=Date.parse("${PONUDA.until}"),K="tm-ponuda",q=/[?&]ponuda=(on|off)/.exec(location.search),on=q&&q[1]==="on";if(q&&q[1]==="off")return;var n=Date.now();if(on&&(n>=Z||n<A)){A=n-6*864e5;Z=n+6*864e5}if(n<A||n>=Z)return;h.setAttribute("data-ponuda","");var b=document.getElementById("tm-ponuda"),t=b.querySelector("[data-sat]"),S=null,open=true,form=false;try{if(!on&&localStorage.getItem(K)===String(Z))open=false;S=sessionStorage}catch(e){}function p(x){return x<10?"0"+x:x}function show(){if(form)h.setAttribute("data-nanos-odmah","");if(open)h.setAttribute("data-nanos",form?"dolje":"gore");else h.removeAttribute("data-nanos")}function tick(){var s=Math.floor((Z-Date.now())/1e3);if(s<=0){open=false;show();h.removeAttribute("data-ponuda");clearInterval(I);return}t.textContent=Math.floor(s/86400)+" d "+p(Math.floor(s/3600)%24)+" h "+p(Math.floor(s/60)%60)+" min "+p(s%60)+" s"}var I=setInterval(function(){if(!document.hidden)tick()},1e3);tick();h.style.setProperty("--nivo",Math.min(1,(n-A)/(Z-A)).toFixed(3));b.addEventListener("click",function(e){if(e.target.closest("[data-zatvori]")){open=false;try{localStorage.setItem(K,String(Z))}catch(x){}show()}else if(e.target.closest("[data-zelim]"))window.dispatchEvent(new CustomEvent("${PACKAGE_EVENT}",{detail:${JSON.stringify(FORM_TEXT)}}))});var seen=on;try{seen=seen||S.getItem(K)==="1"}catch(e){}if(seen)h.setAttribute("data-nanos-odmah","");addEventListener("load",function(){setTimeout(function(){if("IntersectionObserver" in window)new IntersectionObserver(function(es){form=es[es.length-1].isIntersecting;if(h.hasAttribute("data-nanos"))show()},{rootMargin:"0px 0px -35% 0px"}).observe(document.getElementById("kontakt"));show();try{S.setItem(K,"1")}catch(e){}},seen?0:1500)})})();`;

/** Nanos snijega s ponudom na dnu ekrana. Mora biti nakon sekcije Kontakt. */
export function PonudaNanos() {
  if (!PONUDA.active) return null;
  return (
    <>
      <aside id="tm-ponuda" className="pn" aria-label={PONUDA.name}>
        <div aria-hidden className="pn-hill" />
        <div className="pn-body">
          <p className="pn-text">
            <strong>
              {PONUDA.packageName} stranica za {PONUDA.price}
            </strong>{" "}
            <span className="pn-old">umjesto {PONUDA.oldPrice}</span>
          </p>
          <p className="pn-clock">
            <span className="sr-only">Ponuda vrijedi {PONUDA.untilText}.</span>
            <span aria-hidden>
              Još <b data-sat="" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: "" }} />
            </span>
          </p>
          <a href="#kontakt" data-zelim="" className="pn-cta">
            {PONUDA.cta}
          </a>
          <button type="button" data-zatvori="" aria-label="Zatvori ponudu" className="pn-close">
            <X aria-hidden className="h-4 w-4" />
          </button>
        </div>
      </aside>
      <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />
    </>
  );
}

/** Tekst koji se u kontakt formu upiše uz paket dok ponuda traje. */
export const PONUDA_FORM_TEXT = FORM_TEXT;
