import React from "react";

export default function Header({ dark, setDark }) {
  return (
    <header className={`sticky top-0 z-20 border-b ${dark ? "bg-gray-800 border-gray-700" : "bg-white/90 backdrop-blur border-gray-200"}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3">
          <img src="/assets/logo-horizontal.png" alt="Sangaredi TV" className="h-10 w-auto" />
          <div className="leading-tight hidden sm:block">
            <p className="font-extrabold text-lg">Sangaredi TV</p>
            <p className="text-xs opacity-70">La vie quotidienne</p>
          </div>
        </a>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a href="#news" className="hover:opacity-80">Actualités</a>
          <a href="#trends" className="hover:opacity-80">Tendances</a>
          <a href="#contact" className="hover:opacity-80">Contact</a>
          <a href="https://www.facebook.com/share/1GU3cuFD6T/" target="_blank" rel="noopener" className="hover:opacity-80">Facebook</a>
          <a href="https://youtube.com/@sangareditv1?si=udifEkpkdIJWiWG6" target="_blank" rel="noopener" className="hover:opacity-80">YouTube</a>
        </nav>
        <div className="flex items-center gap-2">
          <button className="px-3 py-1 rounded border" onClick={() => setDark(!dark)}>{dark ? "☀️" : "🌙"}</button>
        </div>
      </div>
    </header>
  );
}
