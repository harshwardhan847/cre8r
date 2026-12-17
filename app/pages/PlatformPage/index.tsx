import Features from "./components/Features";
import Hero from "./components/Hero";
import Modules from "./components/Modules";
import Scale from "./components/Scale";
import Transform from "./components/Transform";

/**
 * The product walkthrough: why one platform beats a database plus a
 * spreadsheet, the Discover → Optimise demos and each module. These sections
 * used to sit on the homepage, which now leads with services.
 */
const PlatformPage = () => {
  return (
    <main>
      <Hero />
      <Transform />
      <Features />
      <Scale />
      <Modules />
    </main>
  );
};

export default PlatformPage;
