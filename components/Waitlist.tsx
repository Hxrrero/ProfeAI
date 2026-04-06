"use client";

import { useState } from "react";

export default function Waitlist() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setError("Introduce un email válido");
      return;
    }
    // TODO: conectar con base de datos
    setSubmitted(true);
  }

  return (
    <section className="py-20 bg-gradient-to-br from-indigo-600 to-purple-700">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
          ¿Quieres probarlo antes que nadie?
        </h2>
        <p className="text-indigo-200 text-lg mb-10">
          Únete a la lista de espera y te avisamos en cuanto abramos acceso.
        </p>

        {submitted ? (
          <div className="inline-flex flex-col items-center gap-3 bg-white/10 border border-white/20 rounded-2xl px-8 py-6">
            <div className="w-12 h-12 bg-green-400 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="text-white font-semibold text-lg">¡Apuntado!</p>
            <p className="text-indigo-200 text-sm">Te avisaremos en cuanto ProfeAI esté listo.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <div className="flex-1">
              <input
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError(""); }}
                placeholder="tu@email.es"
                className={`w-full px-4 py-3.5 rounded-xl text-sm text-gray-900 placeholder-gray-400 outline-none focus:ring-2 focus:ring-white/50 ${error ? "ring-2 ring-red-400" : ""}`}
              />
              {error && <p className="text-red-300 text-xs mt-1.5 text-left">{error}</p>}
            </div>
            <button
              type="submit"
              className="shrink-0 bg-white hover:bg-indigo-50 text-indigo-700 font-semibold text-sm px-5 py-3.5 rounded-xl transition-colors shadow-sm whitespace-nowrap"
            >
              Quiero ser de los primeros
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
