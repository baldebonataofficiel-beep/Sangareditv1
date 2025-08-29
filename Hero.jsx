import React from "react";

export default function Hero({ dark }) {
  return (
    <section className={`rounded-3xl p-8 sm:p-10 shadow ${dark ? "bg-gray-800" : "bg-white"}`}>
      <div className="flex flex-col md:flex-row items-center gap-8">
        <img src="/assets/logo-portrait.png" alt="Logo Sangaredi TV" className="w-40 h-auto md:w-48 drop-shadow" />
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold">Sangaredi TV</h1>
          <p className="mt-2 text-lg opacity-80">La vie quotidienne</p>
          <p className="mt-4 max-w-2xl opacity-80">
            Média social communautaire : publications, commentaires, vidéos et tendances locales. Restez connectés à l’actualité.
          </p>
          <div className="mt-6 flex gap-3">
            <a href="#news" className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700">Voir l’actualité</a>
            <a href="#contact" className="px-4 py-2 rounded border">Nous contacter</a>
          </div>
        </div>
      </div>
    </section>
  );
}
