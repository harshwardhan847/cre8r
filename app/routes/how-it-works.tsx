import HowItWorksPage from "~/pages/HowItWorksPage";
import { seo, webPageSchema, breadcrumbSchema } from "~/seo";
import { STATS } from "~/constants";

const DESCRIPTION =
  `How Cre8r runs a creator campaign: six steps from brief to final report, scaled activations across cities and stores, and campaigns for ${STATS.BRANDS} brands across industries.`;

export function meta() {
  return seo({
    title: "How Our Influencer Campaigns Work",
    description: DESCRIPTION,
    path: "/how-it-works",
    jsonLd: [
      webPageSchema({
        name: "How Cre8r campaigns work",
        description: DESCRIPTION,
        path: "/how-it-works",
      }),
      breadcrumbSchema([{ name: "How it works", path: "/how-it-works" }]),
    ],
  });
}

export default function HowItWorks() {
  return <HowItWorksPage />;
}
