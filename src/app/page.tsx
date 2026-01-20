import HeroSection from "@/features/home/hero-section/HeroSection";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <HeroSection />
      <div className=" bg-amber-200 min-h-screen"></div>
      <div className=" bg-amber-500 min-h-screen"></div>
      <div className=" bg-amber-800 min-h-screen"></div>
    </>
  );
}
