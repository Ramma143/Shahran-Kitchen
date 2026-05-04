/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Bestsellers from './components/Bestsellers';
import Menu from './components/Menu';
import AboutUs from './components/AboutUs';
import Offers from './components/Offers';
import Locations from './components/Locations';
import Footer from './components/Footer';
import StickyOrder from './components/StickyOrder';

export default function App() {
  return (
    <div className="min-h-screen bg-surface">
      <Navbar />
      <main>
        <Hero />
        <Bestsellers />
        <Offers />
        <Menu />
        <AboutUs />
        <Locations />
      </main>
      <Footer />
      <StickyOrder />
    </div>
  );
}
