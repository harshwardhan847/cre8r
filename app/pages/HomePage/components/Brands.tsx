import { motion } from "motion/react";
import LogoMarquee from "~/components/LogoMarquee";
import { STAT_LABELS, STATS } from "~/constants";

const statItems = [
  { stat: STATS.CAMPAIGNS, label: STAT_LABELS.CAMPAIGNS, border: "border-l-emerald-400" },
  { stat: STATS.BRANDS, label: STAT_LABELS.BRANDS, border: "border-l-amber-400" },
  { stat: STATS.CREATORS, label: STAT_LABELS.CREATORS, border: "border-l-violet-400" },
  { stat: STATS.AWARDS, label: STAT_LABELS.AWARDS, border: "border-l-rose-400" },
];

const Brands = () => {
  return (
    <section className="py-12 md:py-24 overflow-hidden">
      <p className="container mx-auto px-4 mb-6 md:mb-8 text-center text-sm text-muted-foreground text-pretty">
        <span className="font-medium text-foreground">
          Tata Motors, Hyundai, MG, Tanishq, KFC, MakeMyTrip and Marico
        </span>{" "}
        have run creator campaigns with Cre8r.
      </p>
      <div className="w-full mb-12 md:mb-24 py-8 md:py-12 border-y border-black/5 bg-white">
        <LogoMarquee rows={2} />
      </div>

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-4"
          >
            <p className="eyebrow">Traction</p>
            <h2 className="h2 text-balance">
              {STATS.CAMPAIGNS} campaigns for {STATS.BRANDS} brands, from Gurugram and Mumbai
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-sm">
              Totals across every Cre8r campaign to date, updated October 2026.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-3 md:gap-4">
            {statItems.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.09, duration: 0.4, ease: "easeOut" }}
                className={`p-4 md:p-6 rounded-xl bg-white border border-neutral-100 border-l-4 ${item.border} shadow-sm group hover:shadow-md transition-shadow cursor-default`}
              >
                <div className="text-2xl md:text-3xl font-semibold tracking-tight mb-1 group-hover:scale-105 transition-transform duration-300 origin-left">
                  {item.stat}
                </div>
                <div className="text-xs md:text-sm text-muted-foreground">
                  {item.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Brands;
