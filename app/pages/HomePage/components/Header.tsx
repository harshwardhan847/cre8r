import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "~/components/ui/button";
import { CTA, ELIGIBILITY, STATS } from "~/constants";
import VideoExample from "./VideoExample";

const Header = () => {
  return (
    <header className="w-full mx-auto mt-24 flex flex-col items-center justify-start px-4 md:pt-12 relative md:min-h-[80vh]">
      <div className="w-full absolute -top-20 left-0 scale-100 hue-rotate-180 h-full z-0">
        <img
          src="/header_bg.png"
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          decoding="async"
          className="w-full h-full object-contain 2xl:object-cover object-bottom-left opacity-100"
        />
      </div>
      <div className="flex flex-col gap-4 z-10 items-center justify-center">
        <p className="eyebrow text-center">
          Creator discovery, activation &amp; attribution
        </p>
        <h1 className="h1 text-center font-semibold leading-[1.15] max-w-4xl text-balance">
          Turn creator collaborations into traffic, conversions and sales
        </h1>
        <h2 className="body-lg max-w-2xl text-center text-pretty">
          We find the right creators from {STATS.CREATORS} profiles, run paid,
          barter and UGC campaigns, produce AI creator videos and amplify the
          best content with paid media. One team runs it end to end, and you see
          every result on one dashboard.
        </h2>
        <div className="flex flex-col items-center gap-2 w-full">
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button className="h-12 px-6 font-normal" size={"lg"} asChild>
              <a href={CTA.BRAND.href} target="_blank" rel="noopener noreferrer">
                {CTA.BRAND.label}
              </a>
            </Button>
            <Button variant="outline" className="h-12 px-6 font-normal" size={"lg"} asChild>
              <a href="#services">
                See what we do
                <ArrowRight className="ml-1 w-4 h-4" />
              </a>
            </Button>
          </div>
          <p className="text-xs w-full mt-2 font-medium text-center text-muted-foreground">
            Campaigns live in {ELIGIBILITY.CAMPAIGN_TIMELINE} · No subscription ·{" "}
            <Link
              to="/influencer"
              className="underline underline-offset-4 hover:text-foreground transition-colors"
            >
              I'm a creator
            </Link>
          </p>
        </div>
      </div>
      <VideoExample />
    </header>
  );
};

export default Header;
