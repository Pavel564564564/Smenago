import React from 'react';
import Hero from '../components/Hero';
import HowItWorks from '../components/HowItWorks';
import PwaInstruction from '../components/PwaInstruction';

export default function HomePage() {
  return (
    <div id="home">
      <Hero />
      <HowItWorks />
      <PwaInstruction />
    </div>
  );
}
