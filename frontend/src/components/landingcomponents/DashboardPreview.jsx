const noteCards = [
  { title: 'Movie Review', color: 'bg-orange-100', detail: '3 notes' },
  { title: 'Class Notes', color: 'bg-purple-200', detail: '8 notes' },
  { title: 'Book Lists', color: 'bg-cyan-100', detail: '5 notes' },
]

function DashboardPreview() {
  return (
    <div className="grid overflow-hidden rounded-t-2xl border border-slate-200 bg-white/80 text-left shadow-xl sm:grid-cols-[minmax(110px,20%)_1fr]" aria-label="Preview of the StackNote workspace">
      <aside className="hidden border-r border-stone-200 bg-stone-50/80 p-4 sm:block">
        <a className="text-xs font-bold" href="#home">StackNote</a>
        <div className="my-5 flex gap-1 [&_span]:size-2 [&_span]:rounded-full [&_span:first-child]:bg-green-400 [&_span:nth-child(2)]:bg-yellow-400 [&_span:last-child]:bg-red-400" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <nav className="grid gap-1" aria-label="Workspace sections">
          <a className="flex items-center gap-2 rounded-md px-2 py-1.5 text-xs text-slate-600 bg-slate-100 font-semibold" href="#all-docs"><span>▤</span> All Docs</a>
          <a className="flex items-center gap-2 rounded-md px-2 py-1.5 text-xs text-slate-600" href="#tasks"><span>✓</span> Tasks</a>
          <a className="flex items-center gap-2 rounded-md px-2 py-1.5 text-xs text-slate-600" href="#calendar"><span>▦</span> Calendar</a>
        </nav>
        <p className="mt-5 mb-2 text-xs font-semibold text-slate-500">Starred</p>
        <a className="flex items-center gap-2 rounded-md px-2 py-1.5 text-xs text-slate-600" href="#journal"><span>☆</span> Journal</a>
        <a className="flex items-center gap-2 rounded-md px-2 py-1.5 text-xs text-slate-600" href="#notes"><span>▧</span> Notes</a>
      </aside>

      <div className="min-w-0 bg-linear-to-br from-orange-50 via-indigo-50 to-stone-100 p-3 md:p-5">
        <div className="flex items-center gap-2 [&_h2]:mr-auto [&_h2]:text-sm md:[&_h2]:text-lg [&_h2]:font-bold">
          <h2>My Notes &amp; Ideas</h2>
          <label className="flex w-1/3 items-center gap-1 rounded-full border border-slate-200 bg-white/70 px-2 py-1 [&_input]:w-full [&_input]:min-w-0 [&_input]:text-xs">
            <span aria-hidden="true">⌕</span>
            <input aria-label="Search notes" placeholder="Search" />
          </label>
          <button className="size-7 rounded-full border border-slate-200 bg-white hidden sm:block" type="button" aria-label="Notifications">♧</button>
          <span className="grid size-7 place-items-center rounded-full bg-orange-300 text-xs font-bold" aria-label="User profile">A</span>
        </div>

        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
        <div className="mb-2 flex items-center justify-between text-sm font-semibold">
          <h3>All Docs</h3>
          <div className="flex gap-2 [&_button]:size-6 [&_button]:rounded-full [&_button]:border [&_button]:border-slate-200" aria-label="Document view options">
            <button type="button" aria-label="Grid view">▦</button>
            <button type="button" aria-label="Sort documents">↕</button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 lg:grid-cols-[repeat(3,minmax(0,1fr))_80px]">
          {noteCards.map((card) => (
            <a className={`flex min-h-24 flex-col justify-between rounded-xl p-2 transition hover:-translate-y-1 md:min-h-32 md:p-3 ${card.color}`} href="#all-docs" key={card.title}>
              <span className="text-xs font-bold">{card.title}</span>
              <span className="flex items-center justify-between gap-1">
                <span className="text-[10px] text-slate-600">{card.detail}</span>
                <span className="text-[9px]" aria-hidden="true">•••</span>
              </span>
            </a>
          ))}
          <a className="hidden flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 text-xs lg:flex" href="#new-folder">
            <span className="text-lg" aria-hidden="true">▧</span>
            <span>New folder</span>
          </a>
        </div>
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 [&_section]:rounded-xl [&_section]:border [&_section]:border-slate-200 [&_section]:bg-white [&_section]:p-3 [&_h3]:mb-2 [&_h3]:text-sm [&_h3]:font-semibold [&_label]:flex [&_label]:items-center [&_label]:gap-2 [&_label]:py-1 [&_label]:text-xs">
          <section>
            <h3>Pending tasks</h3>
            {noteCards.map(({ title }) => <label key={title}><input type="checkbox" /> Review {title}</label>)}
          </section>
          <section>
            <h3>Workspace overview</h3>
            {noteCards.map(({ title, detail }) => (
              <div className="flex flex-wrap justify-between gap-1 py-1 text-xs [&_meter]:h-2 [&_meter]:w-full" key={title}>
                <span>{title}</span><span>{detail}</span>
                <meter aria-label={title} min="0" max="8" value={parseInt(detail, 10)} />
              </div>
            ))}
          </section>
        </div>
      </div>
    </div>
  )
}

export default DashboardPreview
