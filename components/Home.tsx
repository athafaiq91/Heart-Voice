import React, { useEffect, useState } from "react";
import Header from "./Header";
import Hero from "./Hero";
import EKGDemo from "./EKGDemo";
import Features from "./Features";
import HowItWorks from "./HowItWorks";
import Quiz from "./Quiz";
import Footer from "./Footer";

export type ThemeMode = "dark" | "light";

const Home: React.FC = () => {
  // Tema default gelap, dapat diubah pengguna dan disimpan di localStorage.
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window === "undefined") return "dark";
    const saved = window.localStorage.getItem("hv-theme");
    return saved === "light" ? "light" : "dark";
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    window.localStorage.setItem("hv-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <div className="min-h-screen bg-canvas text-ink font-sans selection:bg-brand selection:text-white transition-colors duration-200">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-brand focus:text-white focus:px-4 focus:py-2.5 focus:rounded-lg focus:text-sm focus:font-semibold"
      >
        Langsung ke konten utama
      </a>

      <Header theme={theme} onToggleTheme={toggleTheme} />

      <main id="main-content">
        <Hero />
        <EKGDemo />
        <Features />
        <HowItWorks />
        <Quiz />
      </main>

      <Footer />
    </div>
  );
};

export default Home;
