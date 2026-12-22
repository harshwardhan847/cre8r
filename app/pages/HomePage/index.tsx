import { featureFlags } from "../../featureFlags";
import type { BlogCard } from "~/lib/blog";
import Brands from "./components/Brands";
import EmailCard from "./components/EmailCard";
import Explore from "./components/Explore";
import Header from "./components/Header";
import CaseStudiesPreview from "./components/CaseStudiesPreview";
import BlogsPreview from "./components/BlogsPreview";
import Services from "./components/Services";
import Technology from "./components/Technology";
import VideoCarousel from "./components/VideoCarousel";

type Props = {
  latestPosts: BlogCard[];
};

/**
 * The homepage is the brand-facing landing page: what Cre8r does, who it has
 * done it for and the platform behind it. The detail (the six-step process,
 * scaled activations, industries, FAQs) lives on /how-it-works, linked from
 * the Explore cards; the product walkthrough lives on /platform.
 */
const Home = ({ latestPosts }: Props) => {
  return (
    <>
      <header className="w-full h-full min-h-screen bg-background">
        <Header />
      </header>
      <Brands />
      <Services />
      <Technology />
      {/* <VideoCarousel /> */}
      <Explore />
      {featureFlags.enableCaseStudies && <CaseStudiesPreview />}
      <BlogsPreview posts={latestPosts} />
      {/* <EmailCard /> */}
    </>
  );
};

export default Home;
