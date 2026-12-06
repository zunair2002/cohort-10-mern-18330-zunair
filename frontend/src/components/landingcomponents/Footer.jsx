import { Layers, ChevronDown } from 'lucide-react'

const footerLinks = ['Terms of Service', 'Privacy Policy', 'Cookies', 'Sitemap']

const socials = [
  { label: 'Twitter', href: '#' },
  { label: 'GitHub', href: '#' },
  { label: 'Facebook', href: '#' },
  { label: 'Dribbble', href: '#' },
]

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
            aria-label="Flow UI home"
          >
            <Layers className="size-5" aria-hidden="true" />
            <span>flow ui</span>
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
            {socials.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="text-slate-400 transition-colors hover:text-white"
              >
                {label}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-center text-slate-400 md:text-right">
            © 2026 flow ui. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
