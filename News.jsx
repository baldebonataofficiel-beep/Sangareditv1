import React from "react";

const items = [
  { id: 1, title: "Inauguration d’un nouveau centre culturel à Sangaredi", excerpt: "Une initiative locale pour promouvoir l’art et la citoyenneté.", tag: "Culture" },
  { id: 2, title: "Programme jeunesse : sport & éducation", excerpt: "Ateliers gratuits proposés le week-end pour les jeunes.", tag: "Société" },
  { id: 3, title: "Entrepreneuriat local en hausse", excerpt: "Des micro-projets soutenus par la communauté.", tag: "Économie" },
];

export default function News({ dark }) {
  return (
    <section id="news" className="space-y-4">
      <h2 className="text-xl font-bold">📰 Actualités</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((it) => (
          <article key={it.id} className={`rounded-xl p-4 shadow ${dark ? "bg-gray-800" : "bg-white"}`}>
            <p className="text-xs uppercase opacity-70">{it.tag}</p>
            <h3 className="mt-1 font-semibold">{it.title}</h3>
            <p className="mt-2 text-sm opacity-80">{it.excerpt}</p>
            <button className="mt-3 text-sm px-3 py-1 rounded bg-blue-600 text-white hover:bg-blue-700">Lire</button>
          </article>
        ))}
      </div>
    </section>
  );
}
