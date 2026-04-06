import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative pt-24 pb-20 overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-32 w-96 h-96 bg-indigo-100 rounded-full opacity-60 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-purple-100 rounded-full opacity-60 blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center gap-8 lg:gap-10">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 text-indigo-700 text-sm font-medium px-4 py-2 rounded-full">
            <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse" />
            IA diseñada para el currículo español
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight max-w-4xl tracking-tight">
            Crea material educativo{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              adaptado y listo para imprimir
            </span>{" "}
            en segundos
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl leading-relaxed">
            Fichas, actividades, programaciones didácticas, rúbricas y adaptaciones para alumnos con NEE.
            Ajustado a tu comunidad autónoma, tu curso y tu asignatura.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link
              href="/registro"
              className="inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-semibold text-base px-8 py-4 rounded-xl shadow-lg shadow-indigo-200 transition-all hover:shadow-indigo-300 hover:-translate-y-0.5"
            >
              Empieza gratis — 5 fichas sin coste
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
            <a
              href="#como-funciona"
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-gray-700 font-semibold text-base px-8 py-4 rounded-xl border border-gray-200 transition-all hover:-translate-y-0.5"
            >
              <svg className="w-4 h-4 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Ver cómo funciona
            </a>
          </div>

          {/* Social proof */}
          <p className="text-sm text-gray-400">
            Sin tarjeta de crédito · Cancela cuando quieras
          </p>

          {/* Preview card mockup */}
          <div className="w-full max-w-3xl mt-4 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
            {/* Browser bar */}
            <div className="flex items-center gap-2 px-4 py-3 bg-gray-50 border-b border-gray-100">
              <div className="w-3 h-3 bg-red-400 rounded-full" />
              <div className="w-3 h-3 bg-yellow-400 rounded-full" />
              <div className="w-3 h-3 bg-green-400 rounded-full" />
              <div className="flex-1 ml-4 bg-white rounded-md px-3 py-1 text-xs text-gray-400 border border-gray-200">
                profeai.es/generar
              </div>
            </div>
            {/* Mockup content */}
            <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Form side */}
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Configura tu material</h3>
                <div className="space-y-3">
                  {[
                    { label: "Comunidad autónoma", value: "Comunidad de Madrid" },
                    { label: "Curso", value: "4º de Primaria" },
                    { label: "Asignatura", value: "Matemáticas" },
                    { label: "Tipo de material", value: "Ficha de actividades" },
                  ].map((field) => (
                    <div key={field.label}>
                      <label className="text-xs text-gray-500">{field.label}</label>
                      <div className="mt-1 flex items-center justify-between bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700">
                        {field.value}
                        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="w-full bg-indigo-600 text-white text-sm font-medium py-2.5 rounded-lg flex items-center justify-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Generar material
                </button>
              </div>
              {/* Output side */}
              <div className="bg-gray-50 rounded-xl p-4 space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                    <svg className="w-3 h-3 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-xs font-medium text-gray-600">Material generado en 3s</span>
                </div>
                <div className="space-y-2">
                  <div className="h-2.5 bg-gray-200 rounded-full w-full" />
                  <div className="h-2.5 bg-gray-200 rounded-full w-5/6" />
                  <div className="h-2.5 bg-gray-200 rounded-full w-4/6" />
                  <div className="h-2.5 bg-indigo-100 rounded-full w-full mt-4" />
                  <div className="h-2.5 bg-indigo-100 rounded-full w-3/4" />
                  <div className="h-2.5 bg-indigo-100 rounded-full w-5/6" />
                  <div className="h-2.5 bg-gray-200 rounded-full w-full mt-4" />
                  <div className="h-2.5 bg-gray-200 rounded-full w-2/3" />
                </div>
                <button className="w-full mt-2 border border-gray-200 bg-white text-gray-600 text-xs font-medium py-2 rounded-lg flex items-center justify-center gap-1.5">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Descargar PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
