import React from "react";

import Nav from './components/Nav';
import Hero from './components/Hero';
import Section from './components/Section';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-black">
      <Nav />
      <Hero />
      <Section
        title="iPhone 17 Pro"
        subtitle="Built for Apple Intelligence."
        image="/images/hero_iphone.jpg"
      />
      <Section
        title="MacBook Air"
        subtitle="Supercharged by M3."
        image="/images/hero_mac.jpg"
        invert
      />
      <Section
        title="iPad"
        subtitle="Versatile and powerful."
        image="/images/hero_ipad.jpg"
      />
      <Footer />
    </div>
  );
}

export default App;
