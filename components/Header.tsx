"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">P</span>
            </div>
            <span className="text-xl font-bold text-gray-900">
              Profe<span className="text-indigo-600">AI</span>
            </span>
          </Link>

          {/* Nav desktop */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="#funcionalidades" className="text-gray-600 hover:text-indigo-600 text-sm font-medium transition-colors">
              Funcionalidades
            </Link>
            <Link href="#como-funciona" className="text-gray-600 hover:text-indigo-600 text-sm font-medium transition-colors">
              Cómo funciona
            </Link>
            <Link href="#precios" className="text-gray-600 hover:text-indigo-600 text-sm font-medium transition-colors">
              Precios
            </Link>
          </nav>

          {/* CTA desktop */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/registro"
              className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors"
            >
              Iniciar sesión
            </Link>
            <Link
              href="/registro"
              className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
            >
              Empezar gratis
            </Link>
          </div>

          {/* Hamburger mobile */}
          <button
            className="md:hidden p-2 rounded-md text-gray-600"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menú"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100 space-y-3">
            <Link href="#funcionalidades" className="block text-gray-600 text-sm font-medium py-2" onClick={() => setMenuOpen(false)}>
              Funcionalidades
            </Link>
            <Link href="#como-funciona" className="block text-gray-600 text-sm font-medium py-2" onClick={() => setMenuOpen(false)}>
              Cómo funciona
            </Link>
            <Link href="#precios" className="block text-gray-600 text-sm font-medium py-2" onClick={() => setMenuOpen(false)}>
              Precios
            </Link>
            <Link
              href="/registro"
              className="block bg-indigo-600 text-white text-sm font-medium px-4 py-2 rounded-lg text-center mt-2"
              onClick={() => setMenuOpen(false)}
            >
              Empezar gratis
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
