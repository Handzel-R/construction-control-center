export default function Home() {
  return (
    <main className="relative isolate flex min-h-screen flex-col overflow-hidden bg-[#f3f5f1] text-[#14211c]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 -top-44 h-[38rem] w-[38rem] rounded-full bg-[#d9e6db] opacity-70 blur-3xl" />
        <div className="absolute -right-24 top-[18%] h-[34rem] w-[34rem] rounded-full bg-[#e8e4d7] opacity-60 blur-3xl" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-white/70 to-transparent" />
      </div>

      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 sm:px-10 lg:py-8">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#17362d] text-white shadow-lg shadow-[#17362d]/15">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-6 w-6">
              <path d="M4.5 19.5h15M6.5 19.5V9.25L12 5l5.5 4.25V19.5M9 19.5v-6h6v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="flex flex-col gap-1 text-[10px] font-semibold uppercase leading-none tracking-[0.16em] text-[#243b32] sm:text-[11px]">
            <span>Construction</span>
            <span className="text-[#718078]">Control Center</span>
          </span>
        </div>

        <div className="inline-flex items-center gap-2.5 rounded-full border border-[#d7dfd8] bg-white/75 px-3.5 py-2 text-xs font-medium text-[#42534a] shadow-sm backdrop-blur">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#5b8b6a] ring-4 ring-[#5b8b6a]/10" />
          Środowisko lokalne
        </div>
      </header>

      <section className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-12 px-6 pb-14 pt-10 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#d5ded6] bg-white/65 px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.19em] text-[#66766d]">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#7b9b84]" />
            Przestrzeń robocza CCC
          </p>

          <h1 className="mt-7 text-balance text-5xl font-semibold leading-[0.98] tracking-[-0.055em] text-[#14251e] sm:text-6xl lg:text-7xl">
            Construction
            <br className="hidden sm:block" /> Control Center
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-8 text-[#5b6961] sm:text-xl">
            Witaj w lokalnym środowisku roboczym.
          </p>

          <div className="mt-10 flex items-center gap-4 border-t border-[#d9e0da] pt-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#d7dfd8] bg-white/80 text-[#42634e]">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                <path d="M5 19V8.5L12 5l7 3.5V19M8 19v-5h8v5M3.5 19h17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <div>
              <p className="text-sm font-semibold text-[#22362c]">Środowisko lokalne</p>
              <p className="mt-1 text-sm text-[#748078]">Aplikacja działa na Twoim komputerze.</p>
            </div>
          </div>
        </div>

        <div aria-hidden="true" className="relative mx-auto w-full max-w-[31rem]">
          <div className="absolute -inset-4 rounded-[2rem] bg-[#dce5dc]/70 blur-xl" />
          <div className="relative overflow-hidden rounded-[1.75rem] border border-white/70 bg-[#17362d] p-7 text-white shadow-[0_28px_80px_-30px_rgba(23,54,45,0.65)] sm:p-9">
            <div
              className="pointer-events-none absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.07) 1px, transparent 1px)",
                backgroundSize: "32px 32px",
              }}
            />

            <div className="relative flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.2em] text-white/55">
              <span>CCC / Workspace</span>
              <span>01 — Local</span>
            </div>

            <div className="relative mt-16 flex h-48 items-end justify-center gap-3 sm:h-56">
              <div className="relative h-28 w-14 border border-white/25 bg-white/[0.04]">
                <span className="absolute inset-x-2 top-4 border-t border-white/25" />
                <span className="absolute inset-x-2 top-9 border-t border-white/25" />
                <span className="absolute inset-x-2 top-14 border-t border-white/25" />
                <span className="absolute inset-x-2 top-20 border-t border-white/25" />
              </div>
              <div className="relative h-48 w-20 border border-[#d4e2d6]/55 bg-[#d4e2d6]/10">
                <span className="absolute inset-x-2 top-5 border-t border-[#d4e2d6]/45" />
                <span className="absolute inset-x-2 top-12 border-t border-[#d4e2d6]/45" />
                <span className="absolute inset-x-2 top-20 border-t border-[#d4e2d6]/45" />
                <span className="absolute inset-x-2 top-28 border-t border-[#d4e2d6]/45" />
                <span className="absolute inset-x-2 top-36 border-t border-[#d4e2d6]/45" />
              </div>
              <div className="relative h-36 w-16 border border-white/25 bg-white/[0.04]">
                <span className="absolute inset-x-2 top-5 border-t border-white/25" />
                <span className="absolute inset-x-2 top-12 border-t border-white/25" />
                <span className="absolute inset-x-2 top-20 border-t border-white/25" />
                <span className="absolute inset-x-2 top-28 border-t border-white/25" />
              </div>
              <span className="absolute left-3 right-3 top-1/2 border-t border-dashed border-white/30" />
            </div>

            <div className="relative mt-9 flex items-end justify-between border-t border-white/15 pt-6">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50">Construction</p>
                <p className="mt-1 text-2xl font-medium tracking-tight">Control Center</p>
              </div>
              <span className="font-mono text-sm text-white/50">CCC</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

