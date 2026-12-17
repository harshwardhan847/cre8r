import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "~/components/ui/button";
import { CONSTANTS, CTA } from "~/constants";

/** One card per product module, straight from the product nav. */
const Modules = () => {
  const modules = CONSTANTS.NAV_CATEGORIES.product.items;

  return (
    <section
      id="modules"
      className="w-full scroll-mt-24 border-t border-border/10 py-12 md:py-24"
    >
      <div className="container mx-auto flex max-w-6xl flex-col gap-10 px-4 md:gap-14 md:px-8">
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="eyebrow">Modules</p>
          <h2 className="h2 max-w-3xl text-balance">
            Explore each part of the platform
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((module) => {
            const comingSoon = "comingSoon" in module && module.comingSoon === true;
            return (
              <Link
                key={module.id}
                to={module.to}
                className="group flex flex-col rounded-2xl border border-border/10 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <h3 className="flex flex-wrap items-center gap-2 text-base font-medium">
                  {module.label}
                  {comingSoon && (
                    <span className="rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-amber-700">
                      Coming soon
                    </span>
                  )}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {module.description}
                </p>
                <ul className="mt-4 flex flex-1 flex-wrap content-start gap-1.5">
                  {module.features.map((feature) => (
                    <li
                      key={feature}
                      className="rounded-full border border-primary/10 bg-primary/5 px-2.5 py-1 text-xs"
                    >
                      {feature}
                    </li>
                  ))}
                </ul>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium">
                  Explore module
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            );
          })}

          <div className="flex flex-col justify-between gap-6 rounded-2xl bg-primary p-6 text-primary-foreground shadow-sm">
            <div className="flex flex-col gap-2">
              <h3 className="text-base font-medium">See it on your campaign</h3>
              <p className="text-sm leading-relaxed text-primary-foreground/60">
                In a 30-minute demo we search the platform for creators who fit
                your brief and show you how you'd track the results.
              </p>
            </div>
            <Button
              size="lg"
              className="h-10 w-fit bg-white px-4 font-normal text-neutral-900 hover:bg-neutral-100"
              asChild
            >
              <a href={CTA.BRAND.href} target="_blank" rel="noopener noreferrer">
                {CTA.BRAND.label}
                <ArrowRight className="ml-1 size-4" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Modules;
