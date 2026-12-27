import { useState } from 'react'
import { Menu, X, Code2 } from 'lucide-react'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  const links = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#080b12]/90 backdrop-blur-xl">

      {/* Navbar Container */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 md:px-10 md:py-5">

        {/* Logo */}
        <a
          href="#home"
          onClick={() => setIsOpen(false)}
          className="text-xl font-bold tracking-tight text-white"
        >
          SAI<span className="text-blue-500">.</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 lg:flex xl:gap-9">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm text-gray-400 transition-all duration-300 hover:-translate-y-0.5 hover:text-blue-400"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Desktop GitHub Button */}
        <div className="hidden lg:block">
          <a
            href="https://github.com/sai-051107"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm text-white transition-all duration-300 hover:-translate-y-1 hover:border-blue-500 hover:bg-blue-500/10"
          >
            <Code2
              size={17}
              className="transition-transform duration-300 group-hover:scale-110"
            />
            GitHub
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-lg border border-white/10 p-2 text-white transition-all duration-300 hover:border-blue-500 hover:text-blue-400 lg:hidden"
          aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

      </div>

      {/* Mobile Navigation Menu */}
      {isOpen && (
        <div className="border-t border-white/10 bg-[#080b12]/95 px-6 py-5 backdrop-blur-xl lg:hidden">

          <div className="flex flex-col gap-2">

            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="rounded-xl px-4 py-3 text-sm text-gray-300 transition-all duration-300 hover:translate-x-1 hover:bg-blue-500/10 hover:text-blue-400"
              >
                {link.name}
              </a>
            ))}

          </div>

          {/* Mobile GitHub Button */}
          <a
            href="https://github.com/sai-051107"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-white/10 py-3 text-sm text-white transition-all duration-300 hover:border-blue-500 hover:bg-blue-500/10 hover:text-blue-400"
          >
            <Code2 size={17} />
            Visit GitHub
          </a>

        </div>
      )}

    </nav>
  )
}

export default Navbar