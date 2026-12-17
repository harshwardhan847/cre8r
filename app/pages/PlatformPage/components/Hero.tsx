import { ArrowDown } from "lucide-react";
import LogoMarquee from "~/components/LogoMarquee";
import { Button } from "~/components/ui/button";
import { CTA, ELIGIBILITY, STATS } from "~/constants";

const Hero = () => {
  return (
    <>
      <section className="relative mx-auto flex w-full flex-col items-center overflow-hidden px-4 pt-24 pb-16 md:min-h-[70vh] md:pt-36 md:pb-24">
        {/* The same wash as the homepage hero. This hero is shorter, and at
            its natural size the paper-plane drawing in the image lands on the
            copy, so the image is drawn wider than the section: the plane sits
            past the right edge and only the colour shows. */}
        <img
          src="/header_bg.png"
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          decoding="async"
          className="pointer-events-none absolute top-0 left-0 z-0 w-[135%] max-w-none hue-rotate-180"
        />
        <div className="z-10 flex flex-col items-center justify-center gap-4">
          <p className="eyebrow text-center">AI creator marketing platform</p>
          <h1 className="h1 max-w-4xl text-center font-semibold leading-[1.15] text-balance">
            Find, activate and measure creators on one platform
          </h1>
          <p className="body-lg max-w-2xl text-center text-pretty">
            Cre8r.ai searches {STATS.CREATORS} Instagram and YouTube creator
            profiles with AI, runs campaigns with one creator or five hundred,
            and tracks views, reach and comment sentiment in one dashboard. Our
            campaign team steps in when you want us to run it.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button className="h-12 px-6 font-normal" size="lg" asChild>
              <a href={CTA.BRAND.href} target="_blank" rel="noopener noreferrer">
                {CTA.BRAND.label}
              </a>
            </Button>
            <Button variant="outline" className="h-12 px-6 font-normal" size="lg" asChild>
              <a href="#modules">
                Explore the modules
                <ArrowDown className="ml-1 size-4" />
              </a>
            </Button>
          </div>
          <p className="mt-2 text-center text-xs font-medium text-muted-foreground">
            Campaigns live in {ELIGIBILITY.CAMPAIGN_TIMELINE} · No subscription
          </p>
        </div>
      </section>

      <div className="w-full border-y border-black/5 bg-white py-8 md:py-10">
        <p className="mb-6 text-center text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Used on campaigns for {STATS.BRANDS} brands
        </p>
        <LogoMarquee />
      </div>
    </>
  );
};

export default Hero;
