import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import LearningGuideSection from "../components/LearningGuideSection";
import PromptStudio from "../components/PromptStudio";
import CTABanner from "../components/CTABanner";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <LearningGuideSection />
      <PromptStudio />
      <CTABanner />
      <Footer />
    </>
  );
}

export default Home;
