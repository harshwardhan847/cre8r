import type { ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Languages, Layers, MapPin, type LucideIcon } from "lucide-react";
import { CreatorMap } from "~/components/CreatorMap";
import { useAutoCycle } from "~/lib/use-auto-cycle";
import { cn } from "~/lib/utils";

const TIERS = [
  { label: "Celebrity", width: "28%", color: "bg-violet-500" },
  { label: "Macro", width: "50%", color: "bg-violet-400" },
  { label: "Micro", width: "74%", color: "bg-emerald-400" },
  { label: "Nano", width: "100%", color: "bg-emerald-500" },
];

const GREETINGS = [
  { word: "नमस्ते", language: "Hindi", lang: "hi" },
  { word: "வணக்கம்", language: "Tamil", lang: "ta" },
  { word: "నమస్కారం", language: "Telugu", lang: "te" },
  { word: "নমস্কার", language: "Bengali", lang: "bn" },
  { word: "नमस्कार", language: "Marathi", lang: "mr" },
  { word: "ನಮಸ್ಕಾರ", language: "Kannada", lang: "kn" },
  { word: "നമസ്കാരം", language: "Malayalam", lang: "ml" },
  { word: "નમસ્તે", language: "Gujarati", lang: "gu" },
  { word: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ", language: "Punjabi", lang: "pa" },
  { word: "Hello", language: "English", lang: "en" },
];

const MapView = () => (
  <div className="flex h-full flex-col">
    <div className="min-h-0 flex-1">
      <CreatorMap />
    </div>
    <div className="mt-4 flex flex-wrap justify-center gap-4 text-xs text-muted-foreground">
      <span className="flex items-center gap-1.5">
        <span className="size-2.5 rounded-full bg-neutral-900" /> Our hubs
      </span>
      <span className="flex items-center gap-1.5">
        <span className="size-2.5 rounded-full bg-violet-500" /> Metros
      </span>
      <span className="flex items-center gap-1.5">
        <span className="size-2.5 rounded-full bg-emerald-500" /> Tier 2 &amp; 3 towns
      </span>
    </div>
  </div>
);

const TiersView = () => (
  <div className="flex h-full flex-col justify-center gap-3">
    <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
      ↑ More reach
    </span>
    {TIERS.map((tier, i) => (
      <div key={tier.label} className="flex items-center gap-3">
        <span className="w-20 shrink-0 text-sm font-medium">{tier.label}</span>
        <div className="h-9 flex-1">
          <motion.div
            className={cn("h-full rounded-lg", tier.color)}
            initial={{ width: 0 }}
            animate={{ width: tier.width }}
            transition={{ delay: i * 0.12, duration: 0.6, ease: "easeOut" }}
          />
        </div>
      </div>
    ))}
    <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
      ↓ More trust
    </span>
  </div>
);

const LanguagesView = () => (
  <div className="grid h-full grid-cols-2 content-center gap-2.5 sm:grid-cols-3">
    {GREETINGS.map((g, i) => (
      <motion.div
        key={g.language}
        lang={g.lang}
        className="flex flex-col items-start gap-0.5 rounded-xl border border-border/10 bg-neutral-50 px-3.5 py-2.5"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: i * 0.05, duration: 0.25 }}
      >
        <span className="text-lg font-medium leading-snug">{g.word}</span>
        <span className="text-[11px] text-muted-foreground">{g.language}</span>
      </motion.div>
    ))}
  </div>
);

const MODES: { label: string; line: string; icon: LucideIcon; view: () => ReactNode }[] = [
  { label: "Cities & stores", line: "Pin-code mapping, store visits and city rollouts.", icon: MapPin, view: MapView },
  { label: "Creator tiers", line: "Celebrities for reach, nano creators for trust.", icon: Layers, view: TiersView },
  { label: "Languages", line: "Creators who speak your customer's language.", icon: Languages, view: LanguagesView },
];

const Hyperlocal = () => {
  const { ref, index, select, cycling, interval, pauseProps } =
    useAutoCycle<HTMLDivElement>(MODES.length, 6000);
  const View = MODES[index].view;

  return (
    <section
      id="scaled-activations"
      className="w-full scroll-mt-24 border-t border-border/10 py-12 md:py-24"
    >
      <div
        ref={ref}
        {...pauseProps}
        className="container mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 md:px-8 lg:grid-cols-12 lg:gap-16"
      >
        <div className="flex flex-col gap-6 lg:col-span-5">
          <div className="flex flex-col gap-4">
            <p className="eyebrow">Scaled activations</p>
            <h2 className="h2 text-balance">Hundreds of creators, launched together</h2>
          </div>

          <div role="tablist" aria-label="Ways we scale" className="flex flex-col gap-2">
            {MODES.map((mode, i) => {
              const Icon = mode.icon;
              const selected = i === index;
              return (
                <button
                  key={mode.label}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="scale-panel"
                  onClick={() => select(i)}
                  className={cn(
                    "relative overflow-hidden rounded-xl border p-4 text-left transition-colors",
                    selected
                      ? "border-border/15 bg-white shadow-sm"
                      : "border-transparent hover:bg-white/60",
                  )}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={cn(
                        "inline-flex size-8 items-center justify-center rounded-lg transition-colors",
                        selected ? "bg-primary text-primary-foreground" : "bg-neutral-100 text-muted-foreground",
                      )}
                    >
                      <Icon className="size-4" strokeWidth={1.75} />
                    </span>
                    <span className={cn("font-medium", !selected && "text-muted-foreground")}>
                      {mode.label}
                    </span>
                  </span>
                  {selected && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="mt-2 pl-11 text-sm text-muted-foreground"
                    >
                      {mode.line}
                    </motion.p>
                  )}
                  {selected && cycling && (
                    <motion.span
                      key={`${index}-progress`}
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 h-0.5 w-full origin-left bg-foreground/30"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: interval / 1000, ease: "linear" }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div
          id="scale-panel"
          role="tabpanel"
          className="h-[26rem] rounded-2xl border border-border/10 bg-white p-6 shadow-sm md:p-8 lg:col-span-7"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              className="h-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <View />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Hyperlocal;
