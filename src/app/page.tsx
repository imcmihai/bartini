'use client'
import { ScrollTrigger, SplitText } from "gsap/all";
import gsap from "gsap";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";

gsap.registerPlugin(SplitText, ScrollTrigger);
export default function Home() {

  return (
  <main>
      <Navbar/>
      <Hero/>
      <div className="h-dvh bg-black">

      </div>
  </main>
  );
}
