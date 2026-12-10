const content = {
  brand: 'StackNote',
  title: 'Everything you need to organize your work',
  text: 'Capture ideas, turn them into clear next steps, and keep your notes and tasks moving forward from one focused workspace.',
leftTools: [
  { name: 'Create Notes', letter: 'A', color: 'from-fuchsia-500 to-purple-600' },
  { name: 'View Notes', letter: 'B', color: 'from-amber-400 to-green-500' },
],
rightTools: [
  { name: 'Edit Notes', letter: 'C', color: 'from-slate-700 to-slate-900' },
  { name: 'Delete Notes', letter: 'D', color: 'from-sky-400 to-indigo-600' },
],
  features: [
    {
      icon: 'note',
      title: 'Keep every idea organized',
      text: 'Create clear, searchable notes for projects, meetings, and everyday thoughts—without losing context.',
      preview: {
        type: 'note',
        title: 'Project planning notes',
        tags: [
          { label: 'Tag one', style: 'bg-indigo-50 text-indigo-600' },
          { label: 'Tag two', style: 'bg-amber-50 text-amber-700' },
        ],
        badge: { label: 'Label', value: '00' },
      },
    },
    {
      icon: 'task',
      title: 'Turn notes into action',
      text: 'Convert important ideas into manageable tasks so priorities stay visible and work keeps moving.',
      preview: {
        type: 'status',
        title: 'Today’s priorities',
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
      title: 'See progress at a glance',
      text: 'Use a simple overview to understand what is complete, what needs attention, and what comes next.',
      preview: {
        type: 'metrics',
        label: 'Weekly focus',
        value: '72',
        unit: '% complete',
        change: '+12% from last week',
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
'border border-[#E2E8F0]/80 bg-gradient-to-br from-[#EAF6FF]/90 via-white/95 to-[#F0F2FF]/90 backdrop-blur-xl shadow-[0_12px_40px_-10px_rgba(99,102,241,0.28)]'
const panel = 'mx-auto mt-4 w-11/12 rounded-2xl bg-white p-4 shadow-xl shadow-indigo-500/10'

function ToolCard({ tool }) {
  return (
 <div className="flex w-full items-center justify-center rounded-full bg-slate-900 px-3 py-2 text-white shadow-[0_8px_18px_-12px_rgba(15,23,42,0.45)] md:w-36">
  <span className="text-xs font-semibold text-white">
    {tool.name}
  </span>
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
    <article className={`group relative flex flex-col overflow-hidden rounded-3xl bg-gradient-to-br from-sky-100/80 via-white/50 to-indigo-100/40 p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_-15px_rgba(129,140,248,0.45)] ${glass}`}>

  <div className="relative flex items-center gap-2.5">
    <span className="grid size-8 place-items-center rounded-xl bg-white/70 text-slate-700 shadow-sm transition-transform duration-300">
      {icons[feature.icon]}
    </span>

    <h3 className="text-base font-semibold text-slate-900">
      {feature.title}
    </h3>
  </div>

  <p className="relative mt-3 max-w-xs text-sm leading-relaxed text-slate-600">
    {feature.text}
  </p>

  <div className="relative mt-6 h-56 overflow-hidden">
    <Preview data={feature.preview} />
  </div>

  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white/60 to-transparent" />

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
    <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-slate-600">
      {content.text}
    </p>
  </div>

  <div className="relative mx-auto mt-12 flex max-w-4xl flex-col items-center gap-6 md:grid md:grid-cols-[200px_1fr_200px] md:gap-0">

    
<svg
  className="pointer-events-none absolute inset-0 hidden size-full md:block"
  viewBox="0 0 100 100"
  preserveAspectRatio="none"
  fill="none"
  aria-hidden="true"
>
  <g
    stroke="#CBD5E1"
    strokeWidth="1.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {/* Left connectors */}
    <path
      vectorEffect="non-scaling-stroke"
      d="M 16.1 25 H 27.5 Q 28 25 28 25.5 V 49.5 Q 28 50 28.5 50 H 36.5"
    />
    <path
      vectorEffect="non-scaling-stroke"
      d="M 16.1 75 H 27.5 Q 28 75 28 74.5 V 50.5 Q 28 50 28.5 50 H 36.5"
    />

    {/* Right connectors */}
    <path
      vectorEffect="non-scaling-stroke"
      d="M 83.9 25 H 72.5 Q 72 25 72 25.5 V 49.5 Q 72 50 71.5 50 H 63.5"
    />
    <path
      vectorEffect="non-scaling-stroke"
      d="M 83.9 75 H 72.5 Q 72 75 72 74.5 V 50.5 Q 72 50 71.5 50 H 63.5"
    />
  </g>
</svg>


    <div className="order-2 grid w-full grid-cols-2 gap-3 md:order-none md:flex md:flex-col md:gap-12">
      {content.leftTools.map((tool) => (
        <ToolCard key={tool.name} tool={tool} />
      ))}
    </div>

    <div className="relative order-1 justify-self-center py-6 md:order-none">
      <div className="relative flex min-w-[240px] items-center justify-center gap-3 rounded-full bg-slate-900 px-10 py-4 shadow-[0_12px_30px_-14px_rgba(71,85,105,0.30)]">
        <span className="text-2xl font-bold tracking-tight text-white">
          {content.brand}
        </span>
      </div>
    </div>

    <div className="order-3 grid w-full grid-cols-2 gap-3 md:order-none md:flex md:flex-col md:items-end md:gap-12">
      {content.rightTools.map((tool) => (
        <ToolCard key={tool.name} tool={tool} />
      ))}
    </div>
  </div>

  <div
    className="mx-auto h-10 w-px bg-linear-to-b from-slate-300 to-transparent"
    aria-hidden="true"
  />

  <div className="mt-2 grid gap-4 md:grid-cols-3">
    {content.features.map((feature) => (
      <FeatureCard key={feature.title} feature={feature} />
    ))}
  </div>
</section>

  )
}

export default FeaturesSection
