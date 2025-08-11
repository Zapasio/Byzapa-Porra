export default function App() {
  return (
    <div className="min-h-screen bg-[--color-night] text-white">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-white/10 bg-[--color-night]/80 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="ball" aria-hidden />
            <div className="font-extrabold text-xl tracking-tight">ByZaPa Porras</div>
          </div>
          <nav className="ml-auto flex items-center gap-3 text-sm">
            <a href="#reglas" className="px-3 py-1.5 rounded-xl hover:bg-white/10">Reglas</a>
            <a href="#registro" className="px-3 py-1.5 rounded-xl hover:bg-white/10">Registro</a>
            <a href="#premios" className="px-3 py-1.5 rounded-xl hover:bg-white/10">Premios</a>
            <a href="#demo" className="px-3 py-1.5 rounded-xl bg-[--color-brand] text-black font-semibold">Entrar</a>
          </nav>
        </div>
      </header>

      {/* Hero – “Césped” + duelo top */}
      <section className="relative overflow-hidden">
        <div className="pitch">
          <div className="pitch-lines">
            <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 items-center gap-8">
              <div>
                <div className="text-xs uppercase tracking-widest text-white/70">Temporada 25/26</div>
                <h1 className="mt-2 text-4xl md:text-5xl font-extrabold leading-tight">
                  Porra Eliminatoria <span className="text-[--color-accent]">LaLiga</span>
                </h1>
                <p className="mt-4 text-white/80">
                  Elige un equipo por jornada. Si gana o empata, sigues vivo. Si pierde, ¡fuera! 
                  Estrategia pura: administra tus picks de “grandes”.
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <a href="#registro" className="px-5 py-2.5 rounded-2xl bg-[--color-brand] text-black font-semibold">
                    Crear mi cuenta
                  </a>
                  <a href="#reglas" className="px-5 py-2.5 rounded-2xl border border-white/20 hover:bg-white/10">
                    Ver reglas
                  </a>
                </div>
                <p className="mt-3 text-xs text-white/60">
                  *Sin logos oficiales. Equipos representados de forma genérica.
                </p>
              </div>

              {/* Tarjeta “Clásico” estilizada */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 md:p-6">
                <div className="text-sm text-white/60">Partido destacado (demo)</div>
                <div className="mt-3 flex items-center justify-between">
                  <TeamBadge name="Madrid" side="left" />
                  <span className="text-3xl font-black text-white/80">vs</span>
                  <TeamBadge name="Barcelona" side="right" />
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <button className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15">Elegir Madrid</button>
                  <button className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15">Elegir Barcelona</button>
                </div>
                <p className="mt-3 text-xs text-white/60">
                  Guarda a los grandes para jornadas clave 😉
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sección Reglas */}
      <section id="reglas" className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-4">Reglas rápidas</h2>
        <ul className="space-y-2 text-white/85">
          <li>• 38 jornadas. 1 pick por jornada. No repetir equipo (salvo excepción 25/26).</li>
          <li>• Avanzas si tu equipo gana o empata; pierdes si tu equipo pierde.</li>
          <li>• Se valida el marcador final tras VAR (si lo hubiera).</li>
          <li>• Excepción 25/26: puedes repetir a partir de J11 si ya usaste ≥15 equipos.</li>
        </ul>
      </section>

      {/* Registro (placeholder) */}
      <section id="registro" className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-4">Registro</h2>
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5 grid md:grid-cols-2 gap-4">
          <input placeholder="Tu email" className="px-4 py-3 rounded-xl bg-white/10 border border-white/10 outline-none" />
          <button className="px-4 py-3 rounded-xl bg-[--color-brand] text-black font-semibold">Enviar enlace</button>
          <p className="text-xs text-white/60 md:col-span-2">
            (Aquí conectaremos Firebase Auth por email-link.)
          </p>
        </div>
      </section>

      {/* Premios */}
      <section id="premios" className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-4">Premios</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <PrizeCard title="Último en pie" pct="60%" />
          <PrizeCard title="2º/3º" pct="20%" />
          <PrizeCard title="Bonos y retos" pct="20%" />
        </div>
      </section>

      <footer className="py-8 border-t border-white/10 text-center text-xs text-white/60">
        © 2025 ByZaPa · Porra Eliminatoria · Tailwind v4 + Vite
      </footer>
    </div>
  );
}

function TeamBadge({ name, side }) {
  const grad =
    side === "left"
      ? "bg-gradient-to-br from-white/90 via-white/70 to-white/30"
      : "bg-gradient-to-bl from-[#102a43] via-[#1b2a49] to-[#0e1826]";
  return (
    <div className="flex items-center gap-3">
      <div className={`w-14 h-14 rounded-full border border-white/20 ${grad} grid place-items-center`}>
        <span className="text-sm font-black uppercase tracking-widest">{name[0]}</span>
      </div>
      <div className="text-lg font-semibold">{name}</div>
    </div>
  );
}

function PrizeCard({ title, pct }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
      <div className="text-3xl font-black text-[--color-accent]">{pct}</div>
      <div className="font-semibold mt-1">{title}</div>
      <p className="text-sm text-white/70 mt-2">
        Porcentaje del bote. Configurable en admin.
      </p>
    </div>
  );
}
