import React from 'react';
import Hero from './components/Hero/Hero';
import Context from './components/Context/Context';
import DisclosureTimeline from './components/DisclosureTimeline/DisclosureTimeline';
import ExploreSection from './components/ExploreSection/ExploreSection';
import FacilitiesMap from './components/FacilitiesMap/FacilitiesMap';
import TierExplorer from './components/TierExplorer/TierExplorer';
import Conclusion from './components/Conclusion/Conclusion';
import './App.css';

export default function App() {
  return (
    <main>
      <Hero />
      <Context />
      <DisclosureTimeline />
      <ExploreSection />
      <FacilitiesMap />
      <TierExplorer />
      <Conclusion />
    </main>
  );
}
