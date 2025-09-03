import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ContactUs from "./components/ContactUs";

// Simple placeholders – replace with your real pages
const Page = ({ title }) => (
  <div className="max-w-[1240px] mx-auto mt-6 bg-white/75 p-4 sm:p-6 rounded-md border border-black/10">
    <h1 className="text-xl sm:text-2xl font-title mb-2">{title}</h1>
    <p>Content goes here…</p>
  </div>
);

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Page title="Home" />} />
            <Route path="/about" element={<Page title="About Us" />} />
            <Route path="/letters" element={<Page title="Letters" />} />
            <Route path="/photographs" element={<Page title="Photographs" />} />
            <Route
              path="/featured"
              element={<Page title="Featured letters & Photographs" />}
            />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/submission" element={<Page title="Submission" />} />
            <Route path="/shop" element={<Page title="Shop" />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
