"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/animations/gsap";

export function PageHero({
  eyebrow,
  image,
  imageAlt = "",
}: {
  eyebrow: string;
  image: string;
  /** Describes the banner image; leave empty only if it is purely decorative. */
  imageAlt?: string;
}) {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set([".page-hero-banner", ".line", ".page-hero-intro"], {
          clearProps: "all",
          opacity: 1,
        });
        return;
      }

      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .fromTo(
          ".page-hero-banner",
          { scale: 1.08, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1 },
        )
        .from(
          ".line",
          {
            yPercent: 110,
            duration: 0.75,
            stagger: 0.08,
          },
          "<+=0.15"
        )
        .from(
          ".page-hero-glyphs",
          {
            opacity: 0,
            x: 20,
            duration: 0.5,
          },
          "<+=0.05"
        )
        .from(
          ".page-hero-intro",
          {
            opacity: 0,
            y: 8,
            duration: 0.35,
          },
          "<"
        );
    },
    { scope: containerRef },
  );

  return (
    <section ref={containerRef} className="pt-22">
      <div>
        <div className="page-hero-banner relative w-full overflow-hidden h-40 md:h-90">
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            sizes="(min-width: 1340px) 1340px, 100vw"
            className="object-cover"
          />

          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(25,25,25,0)_-28.5%,#191919_100%)]" />

          <div className="relative flex items-center justify-between max-w-335 mx-auto h-full px-4 md:px-0 gap-4">
            <h1 className="page-hero-intro text-4xl md:text-7xl text-white">
              <span className="block overflow-hidden">
                <span className="line block pb-[0.15em]">
                  {eyebrow}
                </span>
              </span>
            </h1>

            <Image
              src="/JAM.svg"
              alt=""
              width={48}
              height={42}
              className="page-hero-glyphs shrink-0 w-9 md:w-22.5 h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
