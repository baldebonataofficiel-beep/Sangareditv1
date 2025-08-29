import React, { useState } from "react";

export default function Contact({ dark }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [ok, setOk] = useState(false);
  const onChange = (e)=> setForm({ ...form, [e.target.name]: e.target.value });
  const submit = ()=> {
    if(form.name && form.email && form.message){
      setOk(true);
      setForm({ name: "", email: "", message: "" });
      setTimeout(()=>setOk(false), 3500);
    }
  };
  return (
    <section id="contact" className="space-y-4">
      <h2 className="text-xl font-bold">📩 Contact</h2>
      <div className={`rounded-2xl p-5 shadow ${dark ? "bg-gray-800" : "bg-white"}`}>
        {ok ? <p className="text-green-500">Merci ! Votre message a été envoyé ✅</p> : (
          <div className="grid gap-2">
            <input name="name" value={form.name} onChange={onChange} placeholder="Votre nom" className={`w-full p-2 rounded border ${dark ? "bg-gray-900 border-gray-700" : "bg-white border-gray-300"}`} />
            <input name="email" value={form.email} onChange={onChange} placeholder="Votre email" className={`w-full p-2 rounded border ${dark ? "bg-gray-900 border-gray-700" : "bg-white border-gray-300"}`} />
            <textarea name="message" value={form.message} onChange={onChange} placeholder="Votre message..." rows="4" className={`w-full p-2 rounded border ${dark ? "bg-gray-900 border-gray-700" : "bg-white border-gray-300"}`} />
            <button onClick={submit} className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700">Envoyer</button>
          </div>
        )}
        <p className="mt-4 text-sm opacity-80">
          Email direct : <a href="mailto:sangareditv1@gmail.com" className="underline">sangareditv1@gmail.com</a> — 
          WhatsApp : <a href="https://wa.me/224624816868" target="_blank" rel="noopener" className="underline">+224 624 816 868</a>
        </p>
      </div>
    </section>
  );
}
