import { motion } from 'framer-motion'

const skillCategories = [
  {
    number: '01',
    title: 'Programming Languages',
    description: 'Building programming fundamentals and logical thinking.',
    skills: ['C', 'C++', 'Python', 'Java'],
  },
  {
    number: '02',
    title: 'Web Fundamentals',
    description: 'Exploring the foundations of web development.',
    skills: ['HTML', 'CSS'],
  },
  {
    number: '03',
    title: 'UI/UX & Design',
    description: 'Exploring visual design and digital experiences.',
    skills: ['Figma'],
  },
  {
    number: '04',
    title: 'Tools & Version Control',
    description: 'Managing code and working with development tools.',
    skills: ['Git', 'GitHub'],
  },
]

function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#080b12] px-6 py-28"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute right-0 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
            What I work with
          </p>

          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            Technical <span className="text-blue-500">Skills.</span>
          </h2>

          <p className="mt-5 max-w-2xl leading-8 text-gray-400">
            Technologies and tools I'm familiar with, currently learning,
            and exploring as I grow as a Computer Science and Design student.
          </p>
        </motion.div>

        {/* Skills grid */}
        <div className="grid gap-6 sm:grid-cols-2">

          {skillCategories.map((category, index) => (
            <motion.div
              key={category.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.12,
              }}
              className="group rounded-3xl border border-white/10 bg-[#0d121d] p-8 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/40 hover:bg-[#111827]"
            >

              {/* Card header */}
              <div className="mb-8 flex items-center justify-between">

                <span className="text-3xl font-bold text-blue-500/70 transition-colors group-hover:text-blue-400">
                  {category.number}
                </span>

                <span className="h-2 w-2 rounded-full bg-blue-500/50 transition-all group-hover:scale-150 group-hover:bg-blue-400" />

              </div>

              {/* Category title */}
              <h3 className="mb-3 text-xl font-semibold text-white">
                {category.title}
              </h3>

              <p className="mb-7 text-sm leading-7 text-gray-400">
                {category.description}
              </p>

              {/* Technology badges */}
              <div className="flex flex-wrap gap-3">

                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-gray-300 transition-all duration-300 hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-blue-400"
                  >
                    {skill}
                  </span>
                ))}

              </div>

            </motion.div>
          ))}

        </div>

        {/* Bottom message */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-12 rounded-3xl border border-white/10 bg-gradient-to-r from-blue-500/10 via-transparent to-violet-500/10 px-8 py-10 text-center"
        >
          <h3 className="text-xl font-semibold text-white">
            Always Learning. Always Building.
          </h3>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-gray-400">
            My technical journey is just getting started.
            I'm continuously exploring new technologies,
            strengthening my fundamentals and developing new skills.
          </p>
        </motion.div>

      </div>
    </section>
  )
}

export default Skills