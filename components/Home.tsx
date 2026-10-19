import React from 'react';
import Header from './Header';
import Hero from './Hero';
import Features from './Features';
import HowItWorks from './HowItWorks';
import EKGDemo from './EKGDemo';
import Quiz from './Quiz';
import Footer from './Footer';

export default function Home() {
  return (
    <div className="bg-[#0b0d10] relative min-h-screen w-full">
      {/* Background blur elements */}
      <div className="absolute h-[434px] left-[959px] top-[152px] w-[449px] pointer-events-none">
        <img alt="" className="absolute inset-[-69.12%_-66.82%] max-w-none w-full h-full" src="/assets/ellipse-2.svg" />
      </div>
      <div className="absolute h-[521.5px] left-[374px] top-[94px] w-[538px] pointer-events-none">
        <img alt="" className="absolute inset-[-57.53%_-55.76%] max-w-none w-full h-full" src="/assets/ellipse-1.svg" />
      </div>
      <div className="absolute h-[652px] left-[-560px] top-[3887px] w-[1553px] pointer-events-none">
        <img alt="" className="absolute inset-[-46.01%_-19.32%] max-w-none w-full h-full" src="/assets/ellipse-3.svg" />
      </div>
      <div className="absolute h-[832px] left-[626px] top-[3627px] w-[1213px] pointer-events-none">
        <img alt="" className="absolute inset-[-36.06%_-24.73%] max-w-none w-full h-full" src="/assets/ellipse-4.svg" />
      </div>

      <Header />
      <Hero />
      <Features />
      <HowItWorks />
      <EKGDemo />
      <Quiz />
      <Footer />
    </div>
  );
}
