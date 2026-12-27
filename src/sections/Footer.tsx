import { Code2, ExternalLink, ArrowUp, Heart } from 'lucide-react'

function Footer() {
  const currentYear = new Date().getFullYear()

  const links = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <footer className="border-t border-white/10 bg-[#080b12] px-6 py-10 text-white">

      <div className="mx-auto max-w-7xl">

        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">

          <a href="#home" className="text-2xl font-bold">
            SAI<span className="text-blue-500">.</span>
          </a>

          <div className="flex flex-wrap justify-center gap-6">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm text-gray-400 transition hover:text-blue-400"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex gap-4">

            <a
              href="https://github.com/sai-051107"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="rounded-full border border-white/10 p-3 text-gray-400 transition hover:border-blue-500 hover:text-blue-400"
            >
              <Code2 size={18} />
            </a>

            <a
              href="https://www.linkedin.com/in/sai-charan-b74a25373"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-full border border-white/10 p-3 text-gray-400 transition hover:border-blue-500 hover:text-blue-400"
            >
              <ExternalLink size={18} />
            </a>

            <a
              href="#home"
              aria-label="Back to top"
              className="rounded-full border border-white/10 p-3 text-gray-400 transition hover:border-blue-500 hover:text-blue-400"
            >
              <ArrowUp size={18} />
            </a>

          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6">

          <div className="flex flex-col items-center justify-between gap-4 text-center text-xs text-gray-500 md:flex-row">

            <p>
              © {currentYear} Sai Charan T K S. All rights reserved.
            </p>

            <p className="flex items-center gap-2">
              Designed & Built with
              <Heart size={13} className="fill-blue-500 text-blue-500" />
              by Sai Charan
            </p>

          </div>

        </div>

      </div>
    </footer>
  )
}

export default Footer