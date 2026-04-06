"use client";

import Link from "next/link";
import { useState } from "react";

const COMUNIDADES = [
  "Andalucía",
  "Aragón",
  "Asturias",
  "Illes Balears",
  "Canarias",
  "Cantabria",
  "Castilla-La Mancha",
  "Castilla y León",
  "Cataluña",
  "Ceuta",
  "Extremadura",
  "Galicia",
  "La Rioja",
  "Madrid",
  "Melilla",
  "Murcia",
  "Navarra",
  "País Vasco",
  "Valencia",
];

const CURSOS = [
  "1º de Primaria",
  "2º de Primaria",
  "3º de Primaria",
  "4º de Primaria",
  "5º de Primaria",
  "6º de Primaria",
];

export default function RegistroPage() {
  const [step, setStep] = useState<"registro" | "perfil">("registro");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    nombre: "",
    email: "",
    password: "",
    comunidad: "",
    cursos: [] as string[],
    aceptaTerminos: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate() {
    const errs: Record<string, string> = {};
    if (!form.nombre.trim()) errs.nombre = "El nombre es obligatorio";
    if (!form.email.trim() || !form.email.includes("@")) errs.email = "Introduce un email válido";
    if (form.password.length < 8) errs.password = "La contraseña debe tener al menos 8 caracteres";
    if (!form.aceptaTerminos) errs.aceptaTerminos = "Debes aceptar los términos";
    return errs;
  }

  function validatePerfil() {
    const errs: Record<string, string> = {};
    if (!form.comunidad) errs.comunidad = "Selecciona tu comunidad autónoma";
    if (form.cursos.length === 0) errs.cursos = "Selecciona al menos un curso";
    return errs;
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setForm((f) => ({ ...f, [name]: checked }));
    } else {
      setForm((f) => ({ ...f, [name]: value }));
    }
    setErrors((errs) => ({ ...errs, [name]: "" }));
  }

  function toggleCurso(curso: string) {
    setForm((f) => ({
      ...f,
      cursos: f.cursos.includes(curso)
        ? f.cursos.filter((c) => c !== curso)
        : [...f.cursos, curso],
    }));
    setErrors((errs) => ({ ...errs, cursos: "" }));
  }

  function handleRegistroSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setStep("perfil");
  }

  function handlePerfilSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validatePerfil();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setLoading(true);
    // TODO: connect to backend
    setTimeout(() => {
      setLoading(false);
      alert("¡Cuenta creada! Próximamente te llegará un email de confirmación.");
    }, 1500);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex flex-col">
      {/* Header minimal */}
      <header className="py-5 px-6">
        <Link href="/" className="flex items-center gap-2 w-fit">
          <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">P</span>
          </div>
          <span className="text-xl font-bold text-gray-900">
            Profe<span className="text-indigo-600">AI</span>
          </span>
        </Link>
      </header>

      {/* Content */}
      <div className="flex flex-1 items-center justify-center py-10 px-4">
        <div className="w-full max-w-md">
          {/* Progress */}
          <div className="flex items-center gap-3 mb-8">
            <div className="flex items-center gap-2">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${step === "registro" ? "bg-indigo-600 text-white" : "bg-green-500 text-white"}`}>
                {step === "registro" ? "1" : (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
              <span className={`text-sm font-medium ${step === "registro" ? "text-gray-900" : "text-gray-500"}`}>
                Cuenta
              </span>
            </div>
            <div className="flex-1 h-0.5 bg-gray-200">
              <div className={`h-full bg-indigo-600 transition-all duration-500 ${step === "perfil" ? "w-full" : "w-0"}`} />
            </div>
            <div className="flex items-center gap-2">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${step === "perfil" ? "bg-indigo-600 text-white" : "bg-gray-200 text-gray-500"}`}>
                2
              </div>
              <span className={`text-sm font-medium ${step === "perfil" ? "text-gray-900" : "text-gray-400"}`}>
                Tu perfil
              </span>
            </div>
          </div>

          {/* Card */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
            {step === "registro" ? (
              <>
                <div className="mb-8">
                  <h1 className="text-2xl font-extrabold text-gray-900">Crea tu cuenta gratis</h1>
                  <p className="text-gray-500 text-sm mt-2">
                    5 generaciones gratuitas, sin tarjeta de crédito.
                  </p>
                </div>

                <form onSubmit={handleRegistroSubmit} className="space-y-5" noValidate>
                  {/* Nombre */}
                  <div>
                    <label htmlFor="nombre" className="block text-sm font-medium text-gray-700 mb-1.5">
                      Nombre completo
                    </label>
                    <input
                      id="nombre"
                      name="nombre"
                      type="text"
                      autoComplete="name"
                      value={form.nombre}
                      onChange={handleChange}
                      placeholder="Ana García Martínez"
                      className={`w-full px-4 py-3 rounded-xl border text-sm text-gray-900 placeholder-gray-400 outline-none transition-colors focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 ${errors.nombre ? "border-red-400 bg-red-50" : "border-gray-200 bg-gray-50 hover:border-gray-300"}`}
                    />
                    {errors.nombre && <p className="text-red-500 text-xs mt-1">{errors.nombre}</p>}
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
                      Correo electrónico
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="ana@colegioprimaria.es"
                      className={`w-full px-4 py-3 rounded-xl border text-sm text-gray-900 placeholder-gray-400 outline-none transition-colors focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 ${errors.email ? "border-red-400 bg-red-50" : "border-gray-200 bg-gray-50 hover:border-gray-300"}`}
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                  </div>

                  {/* Password */}
                  <div>
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1.5">
                      Contraseña
                    </label>
                    <input
                      id="password"
                      name="password"
                      type="password"
                      autoComplete="new-password"
                      value={form.password}
                      onChange={handleChange}
                      placeholder="Mínimo 8 caracteres"
                      className={`w-full px-4 py-3 rounded-xl border text-sm text-gray-900 placeholder-gray-400 outline-none transition-colors focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 ${errors.password ? "border-red-400 bg-red-50" : "border-gray-200 bg-gray-50 hover:border-gray-300"}`}
                    />
                    {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
                  </div>

                  {/* Términos */}
                  <div>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        name="aceptaTerminos"
                        checked={form.aceptaTerminos}
                        onChange={handleChange}
                        className="mt-0.5 w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                      />
                      <span className="text-sm text-gray-600">
                        Acepto los{" "}
                        <Link href="/terminos" className="text-indigo-600 hover:underline font-medium">
                          términos de uso
                        </Link>{" "}
                        y la{" "}
                        <Link href="/privacidad" className="text-indigo-600 hover:underline font-medium">
                          política de privacidad
                        </Link>
                      </span>
                    </label>
                    {errors.aceptaTerminos && <p className="text-red-500 text-xs mt-1">{errors.aceptaTerminos}</p>}
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3.5 rounded-xl text-sm transition-colors shadow-sm"
                  >
                    Continuar
                  </button>
                </form>

                {/* Divider */}
                <div className="flex items-center gap-3 my-6">
                  <div className="flex-1 h-px bg-gray-100" />
                  <span className="text-xs text-gray-400">o</span>
                  <div className="flex-1 h-px bg-gray-100" />
                </div>

                {/* Google SSO (placeholder) */}
                <button
                  type="button"
                  className="w-full flex items-center justify-center gap-3 border border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium py-3 rounded-xl transition-colors"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                  Continuar con Google
                </button>

                <p className="text-center text-sm text-gray-500 mt-6">
                  ¿Ya tienes cuenta?{" "}
                  <Link href="/registro" className="text-indigo-600 hover:underline font-medium">
                    Inicia sesión
                  </Link>
                </p>
              </>
            ) : (
              <>
                <div className="mb-8">
                  <h1 className="text-2xl font-extrabold text-gray-900">Cuéntanos sobre ti</h1>
                  <p className="text-gray-500 text-sm mt-2">
                    Así podremos personalizar el material desde el primer día.
                  </p>
                </div>

                <form onSubmit={handlePerfilSubmit} className="space-y-6" noValidate>
                  {/* Comunidad */}
                  <div>
                    <label htmlFor="comunidad" className="block text-sm font-medium text-gray-700 mb-1.5">
                      ¿En qué comunidad autónoma trabajas?
                    </label>
                    <select
                      id="comunidad"
                      name="comunidad"
                      value={form.comunidad}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border text-sm text-gray-900 outline-none transition-colors focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 ${errors.comunidad ? "border-red-400 bg-red-50" : "border-gray-200 bg-gray-50"}`}
                    >
                      <option value="">Selecciona una comunidad</option>
                      {COMUNIDADES.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                    {errors.comunidad && <p className="text-red-500 text-xs mt-1">{errors.comunidad}</p>}
                  </div>

                  {/* Cursos */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      ¿Qué cursos impartes? <span className="text-gray-400 font-normal">(selecciona todos)</span>
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {CURSOS.map((curso) => (
                        <button
                          key={curso}
                          type="button"
                          onClick={() => toggleCurso(curso)}
                          className={`py-2.5 px-3 rounded-lg border text-sm font-medium transition-all ${
                            form.cursos.includes(curso)
                              ? "bg-indigo-600 border-indigo-600 text-white shadow-sm"
                              : "bg-gray-50 border-gray-200 text-gray-600 hover:border-indigo-300 hover:text-indigo-600"
                          }`}
                        >
                          {curso}
                        </button>
                      ))}
                    </div>
                    {errors.cursos && <p className="text-red-500 text-xs mt-1">{errors.cursos}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-70 text-white font-semibold py-3.5 rounded-xl text-sm transition-colors shadow-sm flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Creando cuenta...
                      </>
                    ) : (
                      "Crear mi cuenta gratis"
                    )}
                  </button>
                </form>
              </>
            )}
          </div>

          {/* Trust badges */}
          <div className="flex items-center justify-center gap-6 mt-8 text-xs text-gray-400">
            <span className="flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              Cifrado SSL
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              Conforme RGPD
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
              Sin tarjeta
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
