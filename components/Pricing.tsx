import Link from "next/link";

export default function Pricing() {
  return (
    <section id="precios" className="py-20 bg-gradient-to-br from-gray-50 to-indigo-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-indigo-600 font-semibold text-sm uppercase tracking-wider mb-3">
            Precios
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            Sencillo y transparente
          </h2>
          <p className="text-lg text-gray-600 max-w-xl mx-auto">
            Empieza gratis. Sin sorpresas. Cancela cuando quieras.
          </p>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {/* Free plan */}
          <div className="flex flex-col gap-6 p-8 bg-white rounded-2xl border border-gray-200 shadow-sm">
            <div>
              <h3 className="text-lg font-bold text-gray-900">Gratis</h3>
              <p className="text-sm text-gray-500 mt-1">Para empezar sin compromiso</p>
            </div>
            <div className="flex items-end gap-1">
              <span className="text-4xl font-extrabold text-gray-900">€0</span>
              <span className="text-gray-500 text-sm mb-1">/mes</span>
            </div>
            <ul className="space-y-3">
              {[
                "5 generaciones gratuitas (sin tarjeta)",
                "Todos los tipos de material",
                "Todas las comunidades autónomas",
                "Descarga en PDF",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-gray-600">
                  <svg className="w-4 h-4 text-green-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </li>
              ))}
              {[
                "Historial de materiales",
                "Soporte prioritario",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-gray-400">
                  <svg className="w-4 h-4 text-gray-300 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/registro"
              className="mt-auto w-full py-3 px-4 border border-gray-300 hover:border-indigo-400 text-gray-700 hover:text-indigo-600 font-semibold text-sm rounded-xl text-center transition-colors"
            >
              Empezar gratis
            </Link>
          </div>

          {/* Pro plan */}
          <div className="relative flex flex-col gap-6 p-8 bg-indigo-600 rounded-2xl shadow-xl shadow-indigo-200">
            {/* Badge */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
              Más popular
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Pro</h3>
              <p className="text-sm text-indigo-200 mt-1">Para el maestro exigente</p>
            </div>
            <div className="flex items-end gap-1">
              <span className="text-4xl font-extrabold text-white">€10</span>
              <span className="text-indigo-200 text-sm mb-1">/mes</span>
            </div>
            <ul className="space-y-3">
              {[
                "Generaciones ilimitadas",
                "Todos los tipos de material",
                "Todas las comunidades autónomas",
                "Descarga en PDF y Word",
                "Historial de materiales",
                "Soporte prioritario por email",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-indigo-100">
                  <svg className="w-4 h-4 text-indigo-300 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/registro"
              className="mt-auto w-full py-3 px-4 bg-white hover:bg-indigo-50 text-indigo-600 font-semibold text-sm rounded-xl text-center transition-colors shadow-sm"
            >
              Empezar con Pro
            </Link>
            <p className="text-center text-xs text-indigo-300">Cancela en cualquier momento</p>
          </div>
        </div>

        {/* FAQ note */}
        <p className="text-center text-sm text-gray-500 mt-10">
          ¿Tienes dudas?{" "}
          <a href="mailto:hola@profeai.es" className="text-indigo-600 hover:underline font-medium">
            Escríbenos a hola@profeai.es
          </a>
        </p>
      </div>
    </section>
  );
}
