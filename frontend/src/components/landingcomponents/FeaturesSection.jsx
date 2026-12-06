const featureCards = [
  {
    number: '01',
    title: 'Keep every idea in one place',
    text: 'Capture a thought the moment it comes to you, then find it again without digging through scattered apps.',
  },
  {
    number: '02',
    title: 'Turn notes into next steps',
    text: 'Make a task from any note, set a gentle reminder, and keep your plans moving forward.',
  },
]

const cardStyles = [
  {
    tint: 'from-orange-100/80 via-white/40 to-white/30',
    hover: 'from-orange-100/70 via-white/10 to-amber-100/70',
    number: 'text-amber-700',
    badge: 'bg-amber-100 text-amber-700',
    sheet: 'bg-amber-200',
    dot: 'bg-orange-400',
  },
  {
    tint: 'from-indigo-100/80 via-white/40 to-white/30',
    hover: 'from-indigo-100/70 via-white/10 to-sky-100/70',
    number: 'text-indigo-600',
    badge: 'bg-indigo-100 text-indigo-600',
    sheet: 'bg-indigo-200',
    dot: 'bg-indigo-400',
  },
]

const glass =
  'border border-white/70 backdrop-blur-xl shadow-[0_8px_32px_-12px_rgba(99,102,241,0.2)]'

const icons = {
  arrow: <path d="M7 17 17 7M8 7h9v9" />,
  scissors: (
    <>
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12" />
    </>
  ),
  clip: <path d="m21.4 11.1-9.2 9.2a6 6 0 0 1-8.5-8.5l9.2-9.2a4 4 0 0 1 5.7 5.7l-9.2 9.2a2 2 0 0 1-2.8-2.8l8.5-8.5" />,
  copy: (
    <>
      <rect x="9" y="9" width="12" height="12" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </>
  ),
}

function Icon({ name, className = 'size-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icons[name]}
    </svg>
  )
}

function Sparkles({ className }) {
  return (
    <svg className={className} viewBox="0 0 40 40" aria-hidden="true">
      <path d="M14 4l2.2 7.8L24 14l-7.8 2.2L14 24l-2.2-7.8L4 14l7.8-2.2z" fill="#818cf8" />
      <path d="M30 20l1.4 4.6L36 26l-4.6 1.4L30 32l-1.4-4.6L24 26l4.6-1.4z" fill="#fbbf24" />
      <circle cx="32" cy="8" r="2" fill="#fb923c" />
    </svg>
  )
}

function NoteIllustration({ style }) {
  return (
    <div className="pointer-events-none absolute -right-3 -bottom-8 hidden w-40 rotate-12 transition-transform duration-500 group-hover:rotate-6 group-hover:-translate-y-1 sm:block" aria-hidden="true">
      <div className={`absolute inset-0 translate-x-2 translate-y-2 rounded-2xl opacity-60 ${style.sheet}`} />
      <div className="relative rounded-2xl bg-white/90 p-4 shadow-lg shadow-indigo-500/10">
        <span className={`block size-5 rounded-md ${style.sheet}`} />
        <div className="mt-3 space-y-2">
          <div className="h-1.5 w-full rounded-full bg-slate-200" />
          <div className="h-1.5 w-4/5 rounded-full bg-slate-200" />
          <div className="h-1.5 w-3/5 rounded-full bg-slate-200" />
        </div>
      </div>
      <span className={`absolute -top-4 -left-6 size-2 rounded-full ${style.dot}`} />
      <span className="absolute -top-8 left-4 size-1.5 rounded-full bg-slate-300" />
    </div>
  )
}

function FeaturesSection() {
  return (
    <section className="mx-auto w-[calc(100%-40px)] max-w-7xl py-12 md:w-4/5" id="pricing">
      <div className="mb-10 text-center md:hidden">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/60 px-4 py-1.5 text-xs font-semibold text-slate-800 shadow-sm backdrop-blur-md">
          <span className="size-1.5 rounded-full bg-indigo-500" />
          The Future of Note-Taking
        </span>
        <h2 className="mt-4 bg-linear-to-b from-slate-950 to-slate-600 bg-clip-text pb-1 text-3xl font-bold leading-tight tracking-tighter text-transparent">
          Master Your Knowledge with
          <br />
          Digital Notecards
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          A thoughtful note-taking space to keep your ideas connected
          <br className="hidden sm:block" /> and your workflow effortlessly clear.
        </p>
      </div>

      <div className="grid items-center gap-8 sm:grid-cols-2 md:gap-12">
        <div className="relative max-w-md">
          <Sparkles className="absolute -top-6 right-0 size-10 sm:right-6" />
          <span className="text-xs font-bold uppercase tracking-wide text-indigo-600">A calmer way to work</span>
          <h3 className="mt-3 bg-linear-to-b from-slate-950 to-slate-600 bg-clip-text pb-1 text-3xl font-bold leading-[1.1] tracking-tighter text-transparent lg:text-5xl">
            Revolutionary Note-Taking Format
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-slate-600">
            No more scattered files. Create powerful, connected notes with a
            simple format that feels natural from day one.
          </p>
          <a
            className="group mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-slate-900 px-6 text-xs font-bold text-white shadow-[0_12px_30px_-10px_rgba(15,23,42,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-10px_rgba(99,102,241,0.6)]"
            href="#download"
          >
            Explore the workspace
            <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
          </a>
        </div>

        <article className={`group relative overflow-hidden rounded-3xl bg-linear-to-br from-sky-100/80 via-white/50 to-indigo-100/40 p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_-15px_rgba(129,140,248,0.45)] ${glass}`}>
          <div className="flex items-center justify-between">
            <span className="rounded-full border border-white/80 bg-white/60 px-3 py-1 text-xs font-medium text-slate-600">
              Personal Engineering
            </span>
            <span className="grid size-8 place-items-center rounded-xl bg-white/70 text-slate-700 shadow-sm transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <Icon name="arrow" />
            </span>
          </div>
          <h4 className="mt-6 text-2xl font-bold tracking-tight text-slate-900">Electronic Switch</h4>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">
            A transistor is a semiconductor device consisting of at least
            three terminals, designed to control the flow of current.
          </p>
          <div className="mt-5 flex items-center justify-between">
            <div className="flex gap-2">
              <span className="rounded-full bg-white/70 px-3 py-1 text-xs font-medium text-slate-700">Electronics</span>
              <span className="rounded-full bg-white/70 px-3 py-1 text-xs font-medium text-slate-700">Study notes</span>
            </div>
            <div className="flex items-center gap-3 text-slate-400">
              <Icon name="scissors" />
              <Icon name="clip" />
              <Icon name="copy" />
            </div>
          </div>
          <div className="mt-5 flex items-center gap-2 border-t border-white/80 pt-4 text-xs text-slate-600">
            <span className="size-1.5 rounded-full bg-emerald-400" />
            Related to <strong className="text-slate-900">Circuits &amp; signals</strong>
          </div>
        </article>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2" id="download">
        {featureCards.map((feature, index) => {
          const style = cardStyles[index % cardStyles.length]
          return (
            <article
              key={feature.number}
              className={`group relative overflow-hidden rounded-3xl bg-linear-to-br p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_-15px_rgba(129,140,248,0.4)] md:min-h-48 ${style.tint} ${glass}`}
            >
              <span className={`pointer-events-none absolute inset-0 bg-linear-to-br opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${style.hover}`} />
              <span className={`relative inline-grid size-9 place-items-center rounded-xl text-sm font-bold ${style.badge}`}>
                {feature.number}
              </span>
              <h3 className="relative mt-4 text-xl font-bold tracking-tight text-slate-900">{feature.title}</h3>
              <p className="relative mt-2 max-w-xs text-sm leading-relaxed text-slate-600">{feature.text}</p>
              <span className="absolute top-5 right-5 grid size-8 place-items-center rounded-full bg-white/70 text-slate-600 shadow-sm">
                <Icon name="arrow" />
              </span>
              <NoteIllustration style={style} />
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default FeaturesSection