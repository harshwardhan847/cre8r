import { useEffect, useState } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { CONSTANTS } from "~/constants";
import { cn } from "~/lib/utils";

/** How many of the brand FAQs to show here; the rest live on /faq-brands. */
const FAQ_COUNT = 5;

/** How long the "typing" dots show before an answer appears. */
const TYPING_MS = 650;

/**
 * The questions a brand asks before booking a call, as a chat: pick a
 * question and the answer arrives as a reply. Every answer is in the
 * prerendered HTML (inactive ones as hidden tab panels), so crawlers read all
 * of them. No FAQPage schema here: that is emitted only on /faq-brands.
 */
const BrandFaq = () => {
  const faqs = CONSTANTS.FAQS.brands.slice(0, FAQ_COUNT);
  const [active, setActive] = useState(0);
  const [typing, setTyping] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!typing) return;
    const timer = setTimeout(() => setTyping(false), TYPING_MS);
    return () => clearTimeout(timer);
  }, [typing]);

  const ask = (i: number) => {
    if (i === active) return;
    setActive(i);
    setTyping(!reduceMotion);
  };

  return (
    <section
      id="faqs"
      className="w-full scroll-mt-24 border-t border-border/10 py-12 md:py-24"
    >
      <div className="container mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 md:px-8 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-6 lg:col-span-5">
          <div className="flex flex-col gap-4">
            <p className="eyebrow">FAQs</p>
            <h2 className="h2 text-balance">Questions brands ask first</h2>
          </div>

          <div role="tablist" aria-label="Brand questions" className="flex flex-col gap-2">
            {faqs.map((faq, i) => (
              <button
                key={faq.question}
                type="button"
                role="tab"
                id={`faq-tab-${i}`}
                aria-selected={i === active}
                aria-controls={`faq-panel-${i}`}
                onClick={() => ask(i)}
                className={cn(
                  "rounded-xl border px-4 py-3 text-left text-sm transition-colors md:text-base",
                  i === active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border/15 bg-white text-foreground hover:border-border/30",
                )}
              >
                {faq.question}
              </button>
            ))}
          </div>

          <Link
            to="/faq-brands"
            className="inline-flex w-fit items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline"
          >
            All brand FAQs
            <ArrowRight className="size-4" />
          </Link>
        </div>

        {/* The chat window. */}
        <div className="flex min-h-96 flex-col overflow-hidden rounded-2xl border border-border/10 bg-white shadow-sm lg:col-span-7">
          <div className="flex items-center gap-3 border-b border-border/10 px-5 py-4">
            <img
              src="/favicon.png"
              alt=""
              className="size-9 rounded-full border border-border/10 bg-white object-contain p-1"
            />
            <div className="flex flex-col">
              <span className="text-sm font-medium">Cre8r campaign team</span>
              <span className="text-xs text-muted-foreground">Answers to common questions</span>
            </div>
          </div>

          <div className="flex flex-1 flex-col gap-3 bg-neutral-50/60 p-5 md:p-6">
            <p className="max-w-[85%] rounded-2xl rounded-bl-sm bg-white px-4 py-2.5 text-sm text-foreground/80 shadow-sm md:text-base">
              Hi! Pick a question and we&apos;ll answer it here.
            </p>
            <div className="flex-1" />
            {faqs.map((faq, i) => {
              const isActive = i === active;
              return (
                <div
                  key={faq.question}
                  id={`faq-panel-${i}`}
                  role="tabpanel"
                  aria-labelledby={`faq-tab-${i}`}
                  hidden={!isActive}
                  className="flex flex-col gap-3"
                  aria-live={isActive ? "polite" : undefined}
                >
                  <motion.p
                    key={`q-${active}`}
                    initial={isActive && !reduceMotion ? { opacity: 0, y: 8 } : false}
                    animate={{ opacity: 1, y: 0 }}
                    className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-primary px-4 py-2.5 text-sm text-primary-foreground md:text-base"
                  >
                    {faq.question}
                  </motion.p>

                  <AnimatePresence mode="wait" initial={false}>
                    {isActive && typing ? (
                      <motion.span
                        key="typing"
                        aria-label="Typing"
                        className="flex w-fit gap-1 rounded-2xl rounded-bl-sm bg-white px-4 py-3.5 shadow-sm"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        {[0, 1, 2].map((dot) => (
                          <motion.span
                            key={dot}
                            className="size-1.5 rounded-full bg-muted-foreground"
                            animate={{ y: [0, -3, 0] }}
                            transition={{ duration: 0.6, repeat: Infinity, delay: dot * 0.12 }}
                          />
                        ))}
                      </motion.span>
                    ) : (
                      <motion.p
                        key={`a-${active}`}
                        initial={isActive && !reduceMotion ? { opacity: 0, y: 8 } : false}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-[90%] rounded-2xl rounded-bl-sm bg-white px-4 py-3 text-sm leading-relaxed text-foreground/80 shadow-sm md:text-base"
                      >
                        {faq.answer}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandFaq;
