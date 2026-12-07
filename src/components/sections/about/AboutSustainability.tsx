"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/animations/gsap";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { aboutSustainability } from "@/lib/data/about";
import { trackConsultationCTAClick } from "@/lib/analytics";

export function AboutSustainability() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".line", {
        yPercent: 110,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(".sustain-photo", {
        scale: 1.08,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(".sustain-row", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });
    },
    { scope: containerRef },
  );

  return (
    <section ref={containerRef} className="pt-15 md:pt-20">
      <Container className="flex flex-col gap-4 md:gap-8 md:flex-row md:items-start md:justify-between px-4 md:px-0">
        <AnimatedHeading
          as="h2"
          lines={["Design Decisions", "That Matter."]}
          className="text-[44px] md:text-6xl font-normal leading-[120%] md:leading-18"
        />
        <div className="max-w-md">
          <p className="text-muted">
            We consider how a space will be used, what its materials need to withstand and how the design can be delivered within the agreed scope.
          </p>
          <div className="mt-3 md:mt-6">
            <MagneticButton>
              <Button
                href="/contact"
                onClick={() => trackConsultationCTAClick("about_sustainability_header")}
              >
                Contact Us
              </Button>
            </MagneticButton>
          </div>
        </div>
      </Container>

      <Container className="mt-7 md:mt-14 flex flex-col-reverse gap-4 md:flex-row md:gap-25 px-4 md:px-0">
        <div className="sustain-photo relative aspect-square w-full md:max-w-90 shrink-0 overflow-hidden">
          <Image
            src="/images/about-strip-06.png"
            alt="Timeless living room interior — gilt-framed damask armchairs and sofa, patterned rug and a monochrome gallery wall"
            fill
            sizes="(max-width: 768px) 100vw, 360px"
            className="object-cover"
          />
        </div>

        <div className="flex flex-1 flex-col gap-2 md:gap-5">
          {aboutSustainability.map((item) => (
            <div
              key={item.index}
              className="sustain-row grid grid-cols-1 gap-3 md:gap-6 border-t border-border py-6 md:grid-cols-[400px_1fr]"
            >
              <div className="flex items-start gap-7 md:gap-12.5">
                <span className="w-8 text-xl text-accent">({item.index})</span>
                <h3 className="text-[27px] -mt-1.5">{item.title}</h3>
              </div>

              <p className="text-muted">{item.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
