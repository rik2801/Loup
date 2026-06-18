import Header from "./components/Header";
import Hero from "./components/Hero";
import WeAreLoup from "./components/WeAreLoup";
import WhatWeDo from "./components/WhatWeDo";
import WhyWeDo from "./components/WhyWeDo";
import Testimonials from "./components/Testimonials";
import FinalCTA from "./components/FinalCTA";
import FollowUs from "./components/FollowUs";
import Footer from "./components/Footer";
import HeroLogoOverlay from "./components/HeroLogoOverlay";
import { useHeroPhase, HERO_PHASE } from "./hooks/useHeroPhase";

export default function App() {
  const {
    phase,
    showContent,
    showChrome,
    showScrollHint,
    isUnlocked,
    onVideoReady,
    onLogoAnchored,
    onContentRevealed,
  } = useHeroPhase();

  const logoAtHeader =
    phase === HERO_PHASE.ANCHORING ||
    phase === HERO_PHASE.CONTENT ||
    phase === HERO_PHASE.UNLOCKED;

  return (
    <>
      <Header showChrome={showChrome} />
      <HeroLogoOverlay
        phase={phase}
        logoAtHeader={logoAtHeader}
        onLogoAnchored={onLogoAnchored}
      />
      <main>
        <Hero
          showContent={showContent}
          showScrollHint={showScrollHint}
          isUnlocked={isUnlocked}
          onVideoReady={onVideoReady}
          onContentRevealed={onContentRevealed}
        />
        <WeAreLoup />
        <WhatWeDo />
        <WhyWeDo />
        <Testimonials />
        <FinalCTA />
        <FollowUs />
      </main>
      <Footer />
    </>
  );
}
