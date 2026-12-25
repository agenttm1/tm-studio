"use client";

import Button from "@/components/ui/Button";
import { PACKAGE_EVENT } from "@/lib/packageEvent";

// Upiše odabrani paket u kontakt formu i odvede do nje.
export default function PackageButton({
  name,
  featured,
  offerText,
}: {
  name: string;
  featured?: boolean;
  offerText?: string; // upiše se umjesto imena dok ponuda traje (data/ponuda.ts)
}) {
  return (
    <Button
      href="#kontakt"
      variant={featured ? "ink" : "outline"}
      className="w-full"
      onClick={() => {
        const offer = offerText && document.documentElement.hasAttribute("data-ponuda");
        window.dispatchEvent(new CustomEvent(PACKAGE_EVENT, { detail: offer ? offerText : name }));
      }}
    >
      Zatražite paket {name}
    </Button>
  );
}
