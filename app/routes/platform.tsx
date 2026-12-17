import PlatformPage from "~/pages/PlatformPage";
import {
  seo,
  webPageSchema,
  breadcrumbSchema,
  softwareApplicationSchema,
} from "~/seo";
import { STATS } from "~/constants";

const DESCRIPTION =
  `Search ${STATS.CREATORS} creator profiles with AI, launch campaigns with hundreds of creators and track views, reach and comment sentiment on one dashboard.`;

export function meta() {
  return seo({
    title: "AI Creator Marketing Platform for Brands in India",
    description: DESCRIPTION,
    path: "/platform",
    jsonLd: [
      webPageSchema({
        name: "The Cre8r.ai platform",
        description: DESCRIPTION,
        path: "/platform",
      }),
      softwareApplicationSchema(),
      breadcrumbSchema([{ name: "Platform", path: "/platform" }]),
    ],
  });
}

export default function Platform() {
  return <PlatformPage />;
}
