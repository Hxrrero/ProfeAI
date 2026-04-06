import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">P</span>
              </div>
              <span className="text-xl font-bold text-white">
                Profe<span className="text-indigo-400">AI</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed max-w-xs">
              Material educativo generado por IA para maestros de primaria españoles. Adaptado a tu comunidad autónoma y listo para imprimir.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4">Plataforma</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#funcionalidades" className="hover:text-white transition-colors">Funcionalidades</Link></li>
              <li><Link href="#como-funciona" className="hover:text-white transition-colors">Cómo funciona</Link></li>
              <li><Link href="#precios" className="hover:text-white transition-colors">Precios</Link></li>
              <li><Link href="/registro" className="hover:text-white transition-colors">Registrarse</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/privacidad" className="hover:text-white transition-colors">Política de privacidad</Link></li>
              <li><Link href="/terminos" className="hover:text-white transition-colors">Términos de uso</Link></li>
              <li><Link href="/cookies" className="hover:text-white transition-colors">Política de cookies</Link></li>
              <li>
                <a href="mailto:hola@profeai.es" className="hover:text-white transition-colors">
                  hola@profeai.es
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>&copy; {new Date().getFullYear()} ProfeAI. Todos los derechos reservados.</p>
          <p className="text-gray-500">Hecho con ❤️ para los maestros de España</p>
        </div>
      </div>
    </footer>
  );
}
