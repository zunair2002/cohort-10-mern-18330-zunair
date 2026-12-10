import { ChevronDown } from 'lucide-react'

const footerLinks = ['Terms of Service', 'Privacy Policy', 'Cookies', 'Sitemap']

const socials = [
  { label: 'Twitter', href: '#', icon: 'twitter' },
  { label: 'GitHub', href: '#', icon: 'github' },
  { label: 'Facebook', href: '#', icon: 'facebook' },
]

function SocialIcon({ name }) {
  const paths = {
    twitter: 'M23.95 4.57a10 10 0 0 1-2.83.78 4.92 4.92 0 0 0 2.16-2.72 9.86 9.86 0 0 1-3.13 1.2 4.92 4.92 0 0 0-8.38 4.49A13.96 13.96 0 0 1 1.64 3.16a4.92 4.92 0 0 0 1.52 6.57 4.9 4.9 0 0 1-2.23-.62v.06a4.92 4.92 0 0 0 3.95 4.82 4.9 4.9 0 0 1-2.22.08 4.92 4.92 0 0 0 4.6 3.42A9.87 9.87 0 0 1 1.15 19.5 13.94 13.94 0 0 0 8.7 21.7c9.05 0 14-7.5 14-14v-.64a10 10 0 0 0 2.45-2.55z',
    github: 'M12 .7a11.3 11.3 0 0 0-3.57 22.02c.57.1.77-.25.77-.55v-2.18c-3.13.68-3.79-1.33-3.79-1.33-.52-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.64 1.22 3.28.93.1-.73.4-1.22.7-1.5-2.5-.28-5.13-1.25-5.13-5.57 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.1-2.98 0 0 .95-.3 3.1 1.16a10.7 10.7 0 0 1 5.64 0c2.15-1.46 3.1-1.16 3.1-1.16.6 1.55.22 2.7.1 2.98.72.79 1.16 1.8 1.16 3.03 0 4.33-2.63 5.28-5.14 5.56.4.35.76 1.02.76 2.05v3.04c0 .3.2.66.78.55A11.3 11.3 0 0 0 12 .7z',
    facebook: 'M13.4 22v-8h2.7l.4-3.1h-3.1V9c0-.9.25-1.5 1.55-1.5h1.65V4.72A22.1 22.1 0 0 0 14.2 4.6c-2.38 0-4 1.45-4 4.12v2.3H7.5V14h2.7v8h3.2z',
  }

  return <svg className="size-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d={paths[name]} /></svg>
}

function Footer() {
  return (
    <footer
      className="mx-auto mb-5 w-[calc(100%-40px)] max-w-7xl rounded-3xl bg-[#0b1230] text-slate-300 shadow-xl shadow-slate-900/15 md:w-4/5"
      aria-label="Footer"
    >
      <div className="px-5 py-10 md:px-8">
        {/* Logo */}
        <div className="flex justify-center">
          <a
            href="/"
            className="inline-flex items-center gap-2 text-lg font-semibold tracking-tight text-white"
            aria-label="StackNote home"
          >
            <span>StackNote</span>
          </a>
        </div>

        {/* Links */}
        <nav
          className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[11px] text-slate-400"
          aria-label="Footer links"
        >
          {footerLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="transition-colors hover:text-white"
            >
              {link}
            </a>
          ))}
        </nav>

        {/* Bottom row */}
        <div className="mt-10 grid grid-cols-1 items-center gap-6 text-[11px] md:grid-cols-3">
          {/* Language */}
          <div className="flex justify-center md:justify-start">
            <button
              type="button"
              className="inline-flex items-center gap-1.5 text-slate-400 transition-colors hover:text-white"
              aria-label="Select language"
            >
              <span>English</span>
              <ChevronDown className="size-3" aria-hidden="true" />
            </button>
          </div>

          {/* Social */}
          <div className="flex items-center justify-center gap-5" aria-label="Social links">
            {socials.map(({ label, href, icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="grid size-8 place-items-center rounded-full bg-white/10 text-slate-300 transition-colors hover:bg-white/20 hover:text-white"
              >
                <SocialIcon name={icon} />
                <span className="sr-only">{label}</span>
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-center text-slate-400 md:text-right">
            © 2026 StackNotes. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
