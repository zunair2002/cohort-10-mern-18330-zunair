const content = {
  brand: 'StackNote',
  title: 'Bring every tool into one calm workspace',
  text: 'Connect the apps your team already uses and keep notes, tasks, and ideas organized in one place.',
  leftTools: [
    { name: 'Tool one', letter: 'A', color: 'from-fuchsia-500 to-purple-600' },
    { name: 'Tool two', letter: 'B', color: 'from-amber-400 to-green-500' },
  ],
  rightTools: [
    { name: 'Tool three', letter: 'C', color: 'from-slate-700 to-slate-900' },
    { name: 'Tool four', letter: 'D', color: 'from-sky-400 to-indigo-600' },
  ],
  features: [
    {
      icon: 'note',
      title: 'Feature one',
      text: 'Short description of the first feature goes here.',
      preview: {
        type: 'note',
        title: 'Card title',
        tags: [
          { label: 'Tag one', style: 'bg-indigo-50 text-indigo-600' },
          { label: 'Tag two', style: 'bg-amber-50 text-amber-700' },
        ],
        badge: { label: 'Label', value: '00' },
      },
    },
    {
      icon: 'task',
      title: 'Feature two',
      text: 'Short description of the second feature goes here.',
      preview: {
        type: 'status',
        title: 'Card title',
        items: [
          { label: 'Item one', count: 0, percent: 60, color: 'bg-indigo-300' },
          { label: 'Item two', count: 0, percent: 40, color: 'bg-amber-400' },
          { label: 'Item three', count: 0, percent: 25, color: 'bg-orange-400' },
          { label: 'Item four', count: 0, percent: 80, color: 'bg-emerald-400' },
        ],
      },
    },
    {
      icon: 'chart',
      title: 'Feature three',
      text: 'Short description of the third feature goes here.',
      preview: {
        type: 'metrics',
        label: 'Label',
        value: '0',
        unit: 'unit',
        change: 'Small note',
        bar: [
          { percent: 40, color: 'bg-indigo-400' },
          { percent: 25, color: 'bg-amber-300' },
          { percent: 33, color: 'bg-rose-300' },
        ],
        stats: [
          { value: '0', label: 'One' },
          { value: '0', label: 'Two' },
          { value: '0', label: 'Three' },
          { value: '0', label: 'Four' },
        ],
      },
    },
  ],
}

const icons = {
  note: (
    <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 4h10l4 4v12H5z" />
      <path d="M9 12h6M9 16h4" />
    </svg>
  ),
  task: (
    <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="4" width="16" height="16" rx="4" />
      <path d="m8.5 12 2.5 2.5 4.5-5" />
    </svg>
  ),
  chart: (
    <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 20V10M12 20V4M19 20v-7" />
    </svg>
  ),
}

const glass =
  'border border-white/70 bg-white/40 backdrop-blur-xl shadow-[0_8px_32px_-12px_rgba(99,102,241,0.2)]'

const panel = 'mx-auto mt-4 w-11/12 rounded-2xl bg-white p-4 shadow-xl shadow-indigo-500/10'

function ToolCard({ tool }) {
  return (
    <div className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 md:w-50 ${glass}`}>
      <span className={`grid size-8 place-items-center rounded-lg bg-linear-to-br ${tool.color} text-sm font-bold text-white`}>
        {tool.letter}
      </span>
      <span className="text-base font-semibold text-slate-900">{tool.name}</span>
    </div>
  )
}

function NotePreview({ data }) {
  return (
    <>
      <div className={panel}>
        <p className="text-sm font-semibold text-slate-900">{data.title}</p>
        <div className="mt-3 space-y-2">
          <div className="h-2 w-full rounded-full bg-slate-100" />
          <div className="h-2 w-5/6 rounded-full bg-slate-100" />
          <div className="h-2 w-2/3 rounded-full bg-slate-100" />
        </div>
        <div className="mt-4 flex gap-2">
          {data.tags.map((tag) => (
            <span key={tag.label} className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${tag.style}`}>
              {tag.label}
            </span>
          ))}
        </div>
      </div>
      <div className="absolute right-2 bottom-8 rounded-xl bg-white px-3 py-2 shadow-lg shadow-indigo-500/10">
        <p className="text-[11px] text-slate-500">{data.badge.label}</p>
        <p className="text-lg font-bold text-slate-900">{data.badge.value}</p>
      </div>
    </>
  )
}

function StatusPreview({ data }) {
  return (
    <div className={panel}>
      <p className="text-sm font-semibold text-slate-900">{data.title}</p>
      <div className="mt-3 space-y-3">
        {data.items.map((item) => (
          <div key={item.label}>
            <div className="flex justify-between text-[11px] text-slate-500">
              <span>{item.label}</span>
              <span>{item.count}</span>
            </div>
            <div className="mt-1 h-1.5 w-full rounded-full bg-slate-100">
              <div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.percent}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function MetricsPreview({ data }) {
  return (
    <>
      <div className={panel}>
        <p className="text-[11px] text-slate-500">{data.label}</p>
        <p className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
          {data.value} <span className="text-sm font-medium text-slate-500">{data.unit}</span>
        </p>
        <p className="text-[11px] text-emerald-600">{data.change}</p>
        <div className="mt-3 flex h-2 overflow-hidden rounded-full">
          {data.bar.map((part, i) => (
            <div key={i} className={part.color} style={{ width: `${part.percent}%` }} />
          ))}
        </div>
      </div>
      <div className="mx-auto mt-3 grid w-11/12 grid-cols-4 rounded-2xl bg-white/80 py-3 text-center shadow-lg shadow-indigo-500/10">
        {data.stats.map((item) => (
          <div key={item.label}>
            <p className="text-lg font-bold text-slate-900">{item.value}</p>
            <p className="text-[11px] text-slate-500">{item.label}</p>
          </div>
        ))}
      </div>
    </>
  )
}

const previews = {
  note: NotePreview,
  status: StatusPreview,
  metrics: MetricsPreview,
}

function FeatureCard({ feature }) {
  const Preview = previews[feature.preview.type]

  return (
    <article className={`group relative flex flex-col overflow-hidden rounded-3xl p-6 transition-all duration-500 hover:-translate-y-1 hover:border-white hover:shadow-[0_20px_50px_-15px_rgba(129,140,248,0.4)] ${glass}`}>
      <span className="pointer-events-none absolute inset-0 bg-linear-to-br from-orange-100/60 via-white/10 to-indigo-100/70 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="relative flex items-center gap-2.5">
        <span className="grid size-8 place-items-center rounded-xl bg-white/80 text-indigo-600 shadow-sm">
          {icons[feature.icon]}
        </span>
        <h3 className="text-base font-semibold text-slate-900">{feature.title}</h3>
      </div>
      <p className="relative mt-3 max-w-xs text-sm leading-relaxed text-slate-600">{feature.text}</p>
      <div className="relative mt-6 h-56 overflow-hidden">
        <Preview data={feature.preview} />
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-white/60 to-transparent" />
    </article>
  )
}

function FeaturesSection() {
  return (
    <section className="mx-auto w-[calc(100%-40px)] max-w-6xl py-16 md:w-4/5" id="about">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="bg-linear-to-b from-slate-950 to-slate-600 bg-clip-text pb-2 text-3xl font-bold leading-tight tracking-tighter text-balance text-transparent sm:text-5xl">
          {content.title}
        </h2>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-slate-600">{content.text}</p>
      </div>

      <div className="relative mx-auto mt-12 flex max-w-4xl flex-col items-center gap-6 md:grid md:grid-cols-[200px_1fr_200px] md:gap-0">
        <svg
          className="pointer-events-none absolute inset-0 hidden size-full md:block"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <g stroke="#cbd5e1" strokeWidth="1.5">
            <path vectorEffect="non-scaling-stroke" d="M 22.3 25 H 28 V 50 H 34.4" />
            <path vectorEffect="non-scaling-stroke" d="M 22.3 75 H 28 V 50 H 34.4" />
            <path vectorEffect="non-scaling-stroke" d="M 77.7 25 H 72 V 50 H 65.6" />
            <path vectorEffect="non-scaling-stroke" d="M 77.7 75 H 72 V 50 H 65.6" />
          </g>
        </svg>

        <div className="order-2 grid w-full grid-cols-2 gap-3 md:order-none md:flex md:flex-col md:gap-12">
          {content.leftTools.map((tool) => (
            <ToolCard key={tool.name} tool={tool} />
          ))}
        </div>

        <div className="relative order-1 justify-self-center py-6 md:order-none">
          <div className="relative flex items-center gap-3 rounded-full bg-slate-900 px-8 py-4 shadow-[0_20px_50px_-12px_rgba(79,70,229,0.55)]">
            <span className="grid size-8 place-items-center rounded-full bg-white text-sm font-bold text-slate-900">
              {content.brand[0]}
            </span>
            <span className="text-2xl font-bold tracking-tight text-white">{content.brand}</span>
          </div>
        </div>

        <div className="order-3 grid w-full grid-cols-2 gap-3 md:order-none md:flex md:flex-col md:items-end md:gap-12">
          {content.rightTools.map((tool) => (
            <ToolCard key={tool.name} tool={tool} />
          ))}
        </div>
      </div>

      <div className="mx-auto h-10 w-px bg-linear-to-b from-slate-300 to-transparent" aria-hidden="true" />

      <div className="mt-2 grid gap-4 md:grid-cols-3">
        {content.features.map((feature) => (
          <FeatureCard key={feature.title} feature={feature} />
        ))}
      </div>
    </section>
  )
}

export default FeaturesSection