import { motion } from "motion/react";
import { MapPin } from "lucide-react";

const CAPABILITIES = [
  "Pin-code creator mapping",
  "Tier-wise and language-wise creator activations",
  "Retail and store-visit campaigns",
  "AI-led regional script and content moderation",
  "Nano and micro creator activations",
  "Hyperlocal festive and regional UGC",
  "City-specific creator rollouts",
  "Retail launch and experience-zone activations",
];

const Hyperlocal = () => {
  return (
    <section className="w-full border-t border-border/10 py-12 md:py-24">
      <div className="container mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 md:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col gap-4 lg:col-span-5">
          <p className="eyebrow">Scaled activations</p>
          <h2 className="h2 text-balance">
            Hundreds of creators, across cities, stores and languages
          </h2>
          <p className="body text-pretty">
            Built for brands that want creator-led visibility, store footfall
            and hyperlocal storytelling across cities and store networks.
            Celebrities for reach and nano creators for trust, launched
            together.
          </p>
        </div>

        <motion.ul
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="grid grid-cols-1 gap-x-8 gap-y-5 rounded-2xl border border-border/10 bg-white p-6 shadow-sm sm:grid-cols-2 md:p-10 lg:col-span-7"
        >
          {CAPABILITIES.map((item) => (
            <li key={item} className="flex items-center gap-3">
              <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <MapPin className="size-4" strokeWidth={1.75} />
              </span>
              <span className="text-sm font-medium leading-snug">{item}</span>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
};

export default Hyperlocal;
