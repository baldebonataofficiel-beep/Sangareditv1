import React from "react";

export default function Footer({ dark }) {
  return (
    <footer className={`${dark ? "bg-gray-900 text-white" : "bg-gray-900 text-white"} mt-10`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <img src="/assets/logo-horizontal.png" alt="Sangaredi TV" className="h-8 w-auto" />
          <span className="text-sm opacity-80">© {new Date().getFullYear()} Sangaredi TV — La vie quotidienne</span>
        </div>
        <div className="flex gap-5 text-sm">
          <a href="https://www.facebook.com/share/1GU3cuFD6T/" target="_blank" rel="noopener" className="hover:opacity-80">Facebook</a>
          <a href="https://youtube.com/@sangareditv1?si=udifEkpkdIJWiWG6" target="_blank" rel="noopener" className="hover:opacity-80">YouTube</a>
          <a href="https://wa.me/224624816868" target="_blank" rel="noopener" className="hover:opacity-80">WhatsApp</a>
          <a href="mailto:sangareditv1@gmail.com" className="hover:opacity-80">Email</a>
        </div>
      </div>
    </footer>
  );
}
