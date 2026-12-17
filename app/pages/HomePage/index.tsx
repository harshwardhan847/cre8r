import { featureFlags } from "../../featureFlags";
import type { BlogCard } from "~/lib/blog";
import Brands from "./components/Brands";
import EmailCard from "./components/EmailCard";
import Header from "./components/Header";
import CaseStudiesPreview from "./components/CaseStudiesPreview";
import BlogsPreview from "./components/BlogsPreview";
import HomeFaq from "./components/HomeFaq";
import Hyperlocal from "./components/Hyperlocal";
import Industries from "./components/Industries";
import Services from "./components/Services";
import Technology from "./components/Technology";
import VideoCarousel from "./components/VideoCarousel";
import Workflow from "./components/Workflow";

type Props = {
  latestPosts: BlogCard[];
};

/**
 * The homepage is the brand-facing landing page: what Cre8r does, who it has
 * done it for and how a campaign runs. The product walkthrough (demos, the
 * platform video, module detail) lives on /platform.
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
      <Workflow />
      <Hyperlocal />
      <Industries />
      {featureFlags.enableCaseStudies && <CaseStudiesPreview />}
      <HomeFaq />
      <BlogsPreview posts={latestPosts} />
      {/* <EmailCard /> */}
    </>
  );
};

export default Home;
