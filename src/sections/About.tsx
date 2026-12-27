import { motion } from 'framer-motion'
import { GraduationCap, Code2, Lightbulb, Target } from 'lucide-react'

const highlights = [
  {
    icon: GraduationCap,
    title: 'Education',
    description: 'B.E. Computer Science & Design',
    detail: 'Easwari Engineering College · 2025–2029',
  },
  {
    icon: Code2,
    title: 'Interests',
    description: 'Software Development',
    detail: 'Programming, technology and web experiences.',
  },
  {
    icon: Lightbulb,
    title: 'Mindset',
    description: 'Curious & Creative',
    detail: 'Learning, experimenting and solving problems.',
  },
  {
    icon: Target,
    title: 'Current Focus',
    description: 'Building My Foundations',
    detail: 'Strengthening programming and development skills.',
  },
]

function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#080b12] px-5 py-24 sm:px-8 md:px-10 md:py-32"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 top-40 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
            Get to know me
          </p>

          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            About <span className="text-blue-500">Me.</span>
          </h2>
        </motion.div>

        <div className="grid items-start gap-14 lg:grid-cols-2 lg:gap-20">

          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="mb-6 text-2xl font-semibold leading-relaxed text-white sm:text-3xl">
              A curious mind with a passion for technology and creativity.
            </h3>

            <div className="space-y-5 text-base leading-8 text-gray-400">
              <p>
                Hello! I'm Sai Charan T K S, a Computer Science and Design
                student at Easwari Engineering College, currently pursuing
                my B.E. degree (2025–2029).
              </p>

              <p>
                I'm interested in programming, software development and
                exploring how technology can solve real-world problems.
                I enjoy experimenting with ideas and discovering new ways
                to build meaningful digital experiences.
              </p>

              <p>
                I'm currently strengthening my programming fundamentals,
                exploring design tools and gradually expanding my technical
                knowledge through hands-on learning and personal projects.
              </p>
            </div>

            {/* Personal Highlight */}
            <div className="mt-9 border-l-2 border-blue-500 pl-5">
              <p className="text-lg font-medium italic text-gray-300">
                "Every expert was once a beginner."
              </p>
            </div>

          </motion.div>

          {/* Highlight Cards */}
          <div className="grid gap-5 sm:grid-cols-2">

            {highlights.map((item, index) => {
              const Icon = item.icon

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.12,
                  }}
                  className="group rounded-2xl border border-white/10 bg-[#0d121d] p-6 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/40 hover:bg-[#111827]"
                >
                  <div className="mb-6 inline-flex rounded-xl border border-blue-500/20 bg-blue-500/10 p-3 text-blue-400 transition-all duration-300 group-hover:scale-110 group-hover:bg-blue-500/20">
                    <Icon size={23} />
                  </div>

                  <h4 className="mb-2 text-lg font-semibold text-white">
                    {item.title}
                  </h4>

                  <p className="mb-2 text-sm font-medium text-blue-400">
                    {item.description}
                  </p>

                  <p className="text-sm leading-6 text-gray-500">
                    {item.detail}
                  </p>
                </motion.div>
              )
            })}

          </div>

        </div>

        {/* Bottom Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-20 rounded-3xl border border-white/10 bg-gradient-to-r from-blue-500/10 via-[#0d121d] to-violet-500/10 p-8 text-center sm:p-12"
        >
          <h3 className="text-2xl font-bold text-white sm:text-3xl">
            The Journey Has Just Begun.
          </h3>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-400">
            Focused on learning, building and growing one step at a time.
            Excited about the possibilities ahead.
          </p>
        </motion.div>

      </div>
    </section>
  )
}

export default About