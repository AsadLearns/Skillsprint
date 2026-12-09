import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import WorkspaceLibrary from "../components/WorkspaceLibrary";
import LearningGuideSection from "../components/LearningGuideSection";
import PromptStudio from "../components/PromptStudio";
import CTABanner from "../components/CTABanner";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <WorkspaceLibrary />
      <LearningGuideSection />
      <PromptStudio />
      <CTABanner />
      <Footer />
    </>
  );
}

export default Home;
