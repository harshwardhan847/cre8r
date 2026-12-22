export const HOW_IT_WORKS_PATH = "/how-it-works";

export type HowItWorksSectionId = "process" | "scaled-activations" | "industries" | "faqs";

export type HowItWorksSection = {
  /** Anchor id of the section on /how-it-works. */
  id: HowItWorksSectionId;
  /** Short label for the jump links in the page hero. */
  label: string;
  /** Card title for the homepage teaser. */
  title: string;
};

/**
 * The sections of /how-it-works, in page order. The page hero's jump links and
 * the homepage "How it works" cards both read this list.
 */
export const HOW_IT_WORKS_SECTIONS: HowItWorksSection[] = [
  { id: "process", label: "Process", title: "Brief to report in six steps" },
  { id: "scaled-activations", label: "Scaled activations", title: "Hundreds of creators, many cities" },
  { id: "industries", label: "Industries", title: "Campaigns in your category" },
  { id: "faqs", label: "FAQs", title: "Questions brands ask first" },
];
