import { Link } from "react-router";
import { ArrowRight, Plus } from "lucide-react";
import { CONSTANTS } from "~/constants";

/** How many of the brand FAQs to show here; the rest live on /faq-brands. */
const FAQ_COUNT = 5;

/**
 * The questions a brand asks before booking a call. Native <details> keeps
 * every answer in the prerendered HTML and needs no JavaScript. No FAQPage
 * schema here: that is emitted only on /faq-brands (see faqPageSchema).
 */
const HomeFaq = () => {
  const faqs = CONSTANTS.FAQS.brands.slice(0, FAQ_COUNT);

  return (
    <section className="w-full border-t border-border/10 py-12 md:py-24">
      <div className="container mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 md:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col gap-4 lg:col-span-4">
          <p className="eyebrow">FAQs</p>
          <h2 className="h2 text-balance">Questions brands ask us first</h2>
          <Link
            to="/faq-brands"
            className="inline-flex w-fit items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline"
          >
            All brand FAQs
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="flex flex-col lg:col-span-8">
          {faqs.map((faq, i) => (
            <details
              key={faq.question}
              open={i === 0}
              className="group border-b border-border/10 py-1"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-2 py-4 text-left text-base font-medium transition-colors hover:bg-white/50 md:text-lg [&::-webkit-details-marker]:hidden">
                {faq.question}
                <Plus
                  aria-hidden="true"
                  className="size-5 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-45"
                />
              </summary>
              <p className="px-2 pb-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeFaq;
