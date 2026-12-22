import BrandFaq from "./components/BrandFaq";
import Hero from "./components/Hero";
import Hyperlocal from "./components/Hyperlocal";
import Industries from "./components/Industries";
import Workflow from "./components/Workflow";

/**
 * The detail behind a managed campaign: the six-step process, scaled
 * activations, industries and the brand FAQs. These sections used to sit on
 * the homepage, which now links here through its "Explore" cards.
 */
const HowItWorksPage = () => {
  return (
    <main>
      <Hero />
      <Workflow />
      <Hyperlocal />
      <Industries />
      <BrandFaq />
    </main>
  );
};

export default HowItWorksPage;
