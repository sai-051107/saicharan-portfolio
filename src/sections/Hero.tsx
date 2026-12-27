import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Code2 } from 'lucide-react'

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#080b12] px-6 pt-28"
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/15 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-violet-600/10 blur-[120px]" />

      {/* Main container */}
      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 py-12 md:grid-cols-2 md:gap-16 md:py-16">

        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Badge */}
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-blue-500/20 bg-blue-500/5 px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-blue-400" />
            <span className="text-xs font-medium tracking-wider text-blue-300">
              COMPUTER SCIENCE & DESIGN STUDENT
            </span>
          </div>

          <p className="mb-3 text-lg text-gray-400">
            Hello, I'm
          </p>

          {/* Name */}
          <h1 className="text-5xl font-bold leading-tight tracking-tight text-white sm:text-6xl md:text-7xl">
            Sai Charan
            <span className="block text-blue-500">
              T K S.
            </span>
          </h1>

          <h2 className="mt-6 text-xl font-medium text-gray-300 md:text-2xl">
            Aspiring Software Engineer
          </h2>

          {/* Description */}
          <p className="mt-6 max-w-xl text-base leading-8 text-gray-400">
            A Computer Science and Design student passionate about
            technology, creative problem-solving, and building meaningful
            digital experiences.
          </p>

          <p className="mt-4 text-sm text-gray-500">
            B.E. Computer Science & Design · 2025–2029
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap gap-4">

            <a
              href="#projects"
              className="group flex items-center gap-2 rounded-full bg-blue-600 px-7 py-3.5 font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/25"
            >
              Explore My Work
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <a
              href="#contact"
              className="rounded-full border border-white/15 px-7 py-3.5 text-white transition-all duration-300 hover:-translate-y-1 hover:border-blue-500 hover:bg-blue-500/10"
            >
              Get In Touch
            </a>

            <a
              href="/resume/Sai_Charan_Resume.pdf"
              download="Sai_Charan_Resume.pdf"
              className="rounded-full border border-blue-500/40 px-7 py-3.5 text-blue-400 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500/10"
            >
              Download Resume ↓
            </a>

          </div>

         {/* Social links */}
<div className="mt-10 flex items-center gap-8">

  {/* GitHub */}
  <a
    href="https://github.com/sai-051107"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="GitHub"
    className="group flex items-center gap-2 text-gray-400 transition-all duration-300 hover:-translate-y-1 hover:text-blue-400 hover:drop-shadow-[0_0_8px_rgba(59,130,246,0.6)]"
  >
    <Code2
      size={22}
      className="transition-transform duration-300 group-hover:scale-125"
    />

    <span className="text-sm transition-all duration-300 group-hover:tracking-wide">
      GitHub
    </span>
  </a>

  {/* LinkedIn */}
  <a
    href="https://www.linkedin.com/in/sai-charan-b74a25373?utm_source=share_via&utm_content=profile&utm_medium=member_android"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="LinkedIn"
    className="group flex items-center gap-2 text-gray-400 transition-all duration-300 hover:-translate-y-1 hover:text-blue-400 hover:drop-shadow-[0_0_8px_rgba(59,130,246,0.6)]"
  >
    <span className="flex h-5 w-5 items-center justify-center rounded-sm border border-current text-xs font-bold transition-all duration-300 group-hover:scale-125">
      in
    </span>

    <span className="text-sm transition-all duration-300 group-hover:tracking-wide">
      LinkedIn
    </span>
  </a>

</div>
        </motion.div>

        {/* RIGHT SIDE - PROFILE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative mx-auto mt-8 w-full max-w-[280px] sm:max-w-sm md:mt-0"
        >
          {/* Image glow */}
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-blue-500/30 to-violet-600/20 blur-2xl" />

          {/* Profile image */}
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#111827] p-2">
            <img
              src="/images/profile.png"
              alt="Sai Charan T K S"
              className="h-[350px] w-full rounded-[1.5rem] object-cover object-top sm:h-[430px]"
            />
          </div>

          {/* Floating card */}
          <div className="absolute -bottom-5 -left-4 rounded-2xl border border-white/10 bg-[#111827]/95 px-5 py-4 shadow-2xl backdrop-blur-xl sm:-left-8">
            <p className="text-xs text-gray-400">
              Currently exploring
            </p>
            <p className="mt-1 font-semibold text-white">
              Software Development
            </p>
          </div>

        </motion.div>

      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-gray-500 transition hover:text-blue-400"
      >
        <ArrowDown size={22} className="animate-bounce" />
      </a>

    </section>
  )
}

export default Hero