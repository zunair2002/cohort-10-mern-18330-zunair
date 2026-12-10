const avatars = [
  { letter: 'J', color: 'from-orange-500 to-orange-700' },
  { letter: 'M', color: 'from-indigo-400 to-indigo-600' },
  { letter: 'A', color: 'from-amber-400 to-amber-600' },
  { letter: 'S', color: 'from-green-600 to-green-800' },
]

function HeroSection() {
  return (
    <section id="home">
      <div className="mx-auto flex max-w-3xl flex-col items-center pt-4 pb-8 text-center sm:pt-8 sm:pb-10">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/60 px-4 py-2 text-xs font-semibold text-slate-800 shadow-[0_8px_24px_-8px_rgba(99,102,241,0.3)] backdrop-blur-md">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-indigo-400 opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-indigo-500" />
          </span>
          Redefining Workspace Productivity
        </span>

        <h1 className="mt-5 text-4xl font-bold leading-[1.08] tracking-tighter text-balance text-slate-900 sm:text-6xl lg:text-7xl">
          Organize Your Notes,
          <br />
          Tasks and Ideas.
        </h1>

        <p className="mt-5 max-w-md text-base leading-relaxed text-slate-600">
          Organize all your notes, tasks, and ideas in one clean workspace to stay
          focused, productive and in control every day.
        </p>

        <div className="mt-6 grid w-full max-w-80 gap-3 min-[390px]:grid-cols-2">
          <a
            className="inline-flex h-12 min-w-36 items-center justify-center rounded-full bg-slate-900 px-7 text-sm font-semibold text-white shadow-[0_12px_30px_-10px_rgba(15,23,42,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-[0_16px_40px_-10px_rgba(99,102,241,0.6)]"
            href="#sign-up"
          >
            Try Free
          </a>
          <a
            className="group inline-flex h-12 items-center justify-center gap-2 rounded-full border border-slate-300 bg-white/50 px-7 text-sm font-semibold text-slate-900 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-400 hover:bg-white/80"
            href="#download"
          >
            Explore features
            <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
          </a>
        </div>

        <div className="mt-5 flex items-center gap-3 text-sm text-slate-600">
          <div className="flex -space-x-2" aria-hidden="true">
            {avatars.map((a) => (
              <span
                key={a.letter}
                className={`grid size-8 place-items-center rounded-full bg-linear-to-br ${a.color} text-[10px] font-bold text-white ring-2 ring-white`}
              >
                {a.letter}
              </span>
            ))}
          </div>
          <span>Join 10k+ thinkers</span>
        </div>
      </div>

      {/* Space for the future hero image, aligned to the landing page gutters. */}
      <div aria-hidden="true" className="aspect-video w-full sm:aspect-[3/1]" />
    </section>
  )
}

export default HeroSection
