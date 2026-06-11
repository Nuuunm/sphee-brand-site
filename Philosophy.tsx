export function Hero() {
  return (
    <section id="top" className="relative flex min-h-svh items-center overflow-hidden px-5 py-24 sm:px-8">
      <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(20,20,20,.08),transparent_36%,rgba(185,185,181,.35))]" />
      <div className="absolute left-1/2 top-1/2 h-[58vh] w-[58vh] -translate-x-1/2 -translate-y-1/2 rounded-full border border-silver/45 bg-white/20 blur-[.2px]" />
      <div className="absolute right-[8%] top-[18%] h-28 w-20 rotate-6 rounded-t-xl rounded-b-[18px] border border-ink/15 bg-fog/70 shadow-2xl shadow-ink/5 sm:h-40 sm:w-28">
        <div className="mx-auto mt-5 h-5 w-5 rounded-full border border-ink/20" />
        <p className="mt-8 text-center text-[9px] uppercase tracking-mood text-ink/40">room 07</p>
      </div>
      <div className="absolute bottom-[12%] left-[8%] h-24 w-24 animate-float rounded-full border border-silver/50 bg-white/45 blur-[1px]" />

      <div className="relative mx-auto grid w-full max-w-7xl gap-12 md:grid-cols-[1.1fr_.9fr] md:items-end">
        <div>
          <p className="mb-5 text-[11px] uppercase tracking-mood text-ink/45">Coming soon / first collection</p>
          <h1 className="max-w-5xl text-[clamp(4rem,15vw,12rem)] font-normal uppercase leading-[.82] tracking-[-.08em]">
            Quiet<br />Mood,
            <span className="block pl-[.08em] text-ink/45">Small</span>
            Playful.
          </h1>
        </div>
        <div className="max-w-sm justify-self-start md:justify-self-end">
          <p className="text-sm leading-8 text-ink/60 sm:text-base">
            White tee, denim, silver light. A little motel nostalgia drifting through an ordinary day.
          </p>
        </div>
      </div>

      <a href="#about" className="absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 text-[10px] uppercase tracking-mood text-ink/45">
        scroll
        <span className="relative h-9 w-px overflow-hidden bg-ink/15">
          <span className="absolute left-0 top-0 h-3 w-px animate-scroll bg-ink/60" />
        </span>
      </a>
    </section>
  );
}
