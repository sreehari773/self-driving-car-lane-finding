"use client";

import { useState } from "react";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import PromiseSection from "@/components/PromiseSection";
import HowItWorks from "@/components/HowItWorks";
import SynqueSeven from "@/components/SynqueSeven";
import WardrobeSelector, { WardrobeType } from "@/components/WardrobeSelector";
import Membership from "@/components/Membership";
import Reserve from "@/components/Reserve";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  const [wardrobe, setWardrobe] = useState<WardrobeType>("signature");

  return (
    <main className="bg-obsidian overflow-x-hidden">
      <Nav />
      <Hero />
      <PromiseSection />
      <HowItWorks />
      <SynqueSeven />
      <WardrobeSelector selected={wardrobe} onSelect={setWardrobe} />
      <Membership wardrobe={wardrobe} />
      <Reserve wardrobe={wardrobe} onWardrobeChange={setWardrobe} />
      <FAQ />
      <Footer />
    </main>
  );
}
