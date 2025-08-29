import React, { useState } from "react";

export default function Trends({ dark }) {
  const [likes, setLikes] = useState(0);
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");

  const add = () => {
    if (text.trim()) { setComments([...comments, text]); setText(""); }
  };

  return (
    <section id="trends" className="space-y-4">
      <h2 className="text-xl font-bold">🔥 Tendances</h2>
      <div className={`rounded-2xl p-5 shadow ${dark ? "bg-gray-800" : "bg-white"}`}>
        <p className="opacity-90">Partagez votre avis sur l’actu du jour !</p>
        <div className="flex items-center gap-4 mt-3">
          <button className="px-3 py-1 rounded border" onClick={() => setLikes(likes + 1)}>❤️ {likes}</button>
          <span>💬 {comments.length}</span>
        </div>
        <div className="mt-3">
          <input value={text} onChange={(e)=>setText(e.target.value)} placeholder="Votre commentaire..." className={`w-full p-2 rounded border ${dark ? "bg-gray-900 border-gray-700" : "bg-white border-gray-300"}`} />
          <button onClick={add} className="mt-2 px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700">Publier</button>
        </div>
        <ul className="mt-3 space-y-2">
          {comments.map((c,i)=>(<li key={i} className={`p-2 rounded ${dark ? "bg-gray-700" : "bg-gray-200"}`}>{c}</li>))}
        </ul>
      </div>
    </section>
  );
}
