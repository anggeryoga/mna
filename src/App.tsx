/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import HowItWorks from "./pages/HowItWorks";
import Campaigns from "./pages/Campaigns";
import AboutUs from "./pages/AboutUs";
import Resources from "./pages/Resources";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/produk" element={<Campaigns />} />
        <Route path="/tentang-kami" element={<AboutUs />} />
        <Route path="/karir" element={<Resources />} />
        <Route path="/kehidupan-mna" element={<HowItWorks />} />
        <Route path="/kontak" element={<Contact />} />
        {/* Fallback routes for old paths if any */}
        <Route path="/campaigns" element={<Campaigns />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}
