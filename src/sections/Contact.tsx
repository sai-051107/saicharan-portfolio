import { motion } from 'framer-motion'
import { Mail, ExternalLink, Code2, BriefcaseBusiness } from 'lucide-react'

const EMAIL = 'tkssaicharan7115@gmail.com'

function Contact() {
  const emailSubject = encodeURIComponent('Portfolio Contact - Sai Charan')

  const emailBody = encodeURIComponent(
    'Hi Sai Charan,\n\nI came across your portfolio and would like to connect with you.\n\n'
  )

  const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${emailSubject}&body=${emailBody}`

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#080b12] px-6 py-28 text-white"
    >
      <div className="pointer-events-none absolute left-1/2 top-20 h-80 w-80 -translate-x-1/2 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
            Get in touch
          </p>

          <h2 className="text-4xl font-bold sm:text-5xl md:text-6xl">
            Let's Build Something
            <span className="block text-blue-500">
              Amazing Together.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-400">
            Interested in collaboration, technology or simply
            connecting? I'd love to hear from you.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl border border-white/10 bg-[#0d121d] p-8 text-center sm:p-12"
        >
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-blue-400">
            <Mail size={30} />
          </div>

          <h3 className="text-2xl font-bold">
            Have something in mind?
          </h3>

          <p className="mx-auto mt-4 max-w-lg leading-7 text-gray-400">
            Drop me an email. Whether it's an opportunity,
            a collaboration or just a conversation, my inbox is open.
          </p>

          <a
            href={gmailLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-blue-600 px-8 py-4 font-semibold transition duration-300 hover:-translate-y-1 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/20"
          >
            <Mail size={19} />
            Say Hello
            <ExternalLink size={16} />
          </a>

          <div className="mt-12 flex flex-wrap justify-center gap-5 border-t border-white/10 pt-8">
            <a
              href="https://github.com/sai-051107"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-white/10 px-6 py-3 text-sm text-gray-300 transition hover:border-blue-500 hover:text-blue-400"
            >
              <Code2 size={17} />
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/sai-charan-b74a25373?utm_source=share_via&utm_content=profile&utm_medium=member_android"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-white/10 px-6 py-3 text-sm text-gray-300 transition hover:border-blue-500 hover:text-blue-400"
            >
              <BriefcaseBusiness size={17} />
              LinkedIn
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact