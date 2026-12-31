"use client";

import Image from "next/image";

const rowOneClients = [
  { name: "Max Healthcare", src: "/clients/max.png", imgScale: "" },
  { name: "EY", src: "/clients/Ernst-Young.png", imgScale: "" },
  { name: "Aten Capital", src: "/clients/Aten-Capital-Private-Limited.png", imgScale: "" },
  { name: "HealthMap Diagnostics", src: "/clients/HealthMap-Diagnostics.png", imgScale: "" },
  { name: "Indian School of Business", src: "/clients/isb.png", imgScale: "" },
  { name: "Alpha Square Partners", src: "/clients/Alpha-Square-Partners-Singapore.png", imgScale: "" },
  { name: "Manipal Hospitals", src: "/clients/Manipal-Hospitals.png", imgScale: "" },
  { name: "Veolia", src: "/clients/Veolia.png", imgScale: "scale-110" },
  { name: "Comviva", src: "/clients/comviva.png", imgScale: "" },
  { name: "The Capital by LakeShore", src: "/clients/the-capital.png", imgScale: "scale-[1.35]" },
  { name: "Moon Beverages", src: "/clients/moon-beverages.png", imgScale: "scale-[1.45]" },
  { name: "Karma Group", src: "/clients/Karma_Group.png", imgScale: "" },
  { name: "Kajrari", src: "/clients/Kajrari-1.png", imgScale: "" },
];

const rowTwoClients = [
  { name: "VPS Lakeshore Hospital", src: "/clients/vps-lakeshore-hospital-logo.png", imgScale: "scale-[1.15]" },
  { name: "Aster", src: "/clients/aster.png", imgScale: "scale-90" },
  { name: "Autometers", src: "/clients/autometers.png", imgScale: "scale-[0.82]" },
  { name: "Bitopi Group", src: "/clients/Bitopi_group.png", imgScale: "" },
  { name: "Chakiat", src: "/clients/chakiat.png", imgScale: "scale-[1.45]" },
  { name: "SCG", src: "/clients/scg.png", imgScale: "" },
  { name: "AIRIA", src: "/clients/AIRIA.png", imgScale: "" },
  { name: "HWH", src: "/clients/HWH.svg", imgScale: "" },
  { name: "CIC", src: "/clients/CIC.png", imgScale: "" },
  { name: "HFS", src: "/clients/hfs.png", imgScale: "" },
  { name: "GHM", src: "/clients/ghm.png", imgScale: "" },
  { name: "Ramit Pal Singh & Associates", src: "/clients/Ramit-Pal-Singh-and-Associates.png", imgScale: "" },
];

function MarqueeTrack({ items, direction = "left" }) {
  const animClass =
    direction === "right" ? "pv-marquee-right" : "pv-marquee-left";

  return (
    <div className="pv-marquee-group overflow-hidden py-1.5">
      <div className={`flex w-max items-center ${animClass}`}>
        {[0, 1].map((dupIdx) => (
          <div
            key={dupIdx}
            aria-hidden={dupIdx === 1}
            className="flex shrink-0 items-center gap-4 pr-4"
          >
            {items.map((client) => (
              <div
                key={`${dupIdx}-${client.name}`}
                title={client.name}
                className="group/card relative flex h-[76px] w-[156px] sm:w-[174px] shrink-0 items-center justify-center rounded-2xl border border-[#E5E5E5] bg-white px-5 py-3 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#8A2332]/40 hover:shadow-[0_12px_24px_-8px_rgba(138,35,50,0.16)]"
              >
                <div className="relative h-[42px] w-full">
                  <Image
                    src={client.src}
                    alt={dupIdx === 0 ? client.name : ""}
                    fill
                    className={`object-contain opacity-85 transition-all duration-300 group-hover/card:opacity-100 group-hover/card:scale-105 ${client.imgScale}`}
                  />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Lively opposing dual-track client logo showcase adapted from PV Advisory.
 */
export default function ClientsRibbon() {
  return (
    <section className="relative bg-[#F6F6F7] border-b border-[#E5E5E5] py-8 md:py-10 overflow-hidden">
      {/* Full-Width Dual-Row Marquee with Narrow Edge Fades */}
      <div className="relative max-w-[1920px] mx-auto space-y-3">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-28 bg-gradient-to-r from-[#F6F6F7] to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-28 bg-gradient-to-l from-[#F6F6F7] to-transparent"
          aria-hidden="true"
        />

        <MarqueeTrack items={rowOneClients} direction="left" />
        <MarqueeTrack items={rowTwoClients} direction="right" />
      </div>
    </section>
  );
}
