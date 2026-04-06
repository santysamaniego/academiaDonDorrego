/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Plans from './components/Plans';
import AboutUs from './components/AboutUs';
import Locations from './components/Locations';
import TrackSection from './components/TrackSection';
import LearnWithUs from './components/LearnWithUs';
import Testimonials from './components/Testimonials';
import Reviews from './components/Reviews';
import Community from './components/Community';
import WhatsAppButton from './components/WhatsAppButton';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen bg-white selection:bg-primary selection:text-black">
      <Navbar />
      
      <main>
        <Hero />
        <Reviews />
        <Plans />
        <AboutUs />
        <TrackSection />
        <Locations />
        <LearnWithUs />
        <Testimonials />
        <Community />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
