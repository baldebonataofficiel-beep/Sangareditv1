import React, { useState } from "react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./sections/Hero.jsx";
import News from "./sections/News.jsx";
import Trends from "./sections/Trends.jsx";
import Contact from "./sections/Contact.jsx";

export default function App() {
  const [dark, setDark] = useState(false);
  return (
    <div className={dark ? "bg-gray-900 text-white min-h-screen" : "bg-gray-50 text-gray-900 min-h-screen"}>
      <Header dark={dark} setDark={setDark} />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
        <Hero dark={dark} />
        <News dark={dark} />
        <Trends dark={dark} />
        <Contact dark={dark} />
      </main>
      <Footer dark={dark} />
    </div>
  );
}
