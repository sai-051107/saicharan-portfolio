import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Code2,
  ExternalLink,
  Star,
  GitFork,
  FolderCode,
} from 'lucide-react'

interface GitHubRepo {
  id: number
  name: string
  description: string | null
  html_url: string
  homepage: string | null
  language: string | null
  stargazers_count: number
  forks_count: number
  fork: boolean
}

const GITHUB_USERNAME = 'sai-051107'

const FEATURED_REPOS = [
  'saicharan-portfolio',
  'githubemc1',
  'githubemc2',
]

function Projects() {
  const [repos, setRepos] = useState<GitHubRepo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchRepositories = async () => {
      try {
        const response = await fetch(
          `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`
        )

        if (!response.ok) {
          throw new Error('Unable to fetch repositories')
        }

        const data: GitHubRepo[] = await response.json()

        const filtered = FEATURED_REPOS
          .map((name) => data.find(
            (repo) => repo.name.toLowerCase() === name.toLowerCase()
          ))
          .filter((repo): repo is GitHubRepo => Boolean(repo) && !repo!.fork)

        setRepos(filtered)
      } catch {
        setError('Unable to load projects. Please try again later.')
      } finally {
        setLoading(false)
      }
    }

    fetchRepositories()
  }, [])

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#080b12] px-5 py-24 text-white sm:px-8 md:px-10 md:py-32"
    >
      <div className="pointer-events-none absolute -right-40 top-40 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
            What I've been building
          </p>

          <h2 className="text-4xl font-bold sm:text-5xl md:text-6xl">
            Featured <span className="text-blue-500">Projects.</span>
          </h2>

          <p className="mt-5 max-w-2xl leading-8 text-gray-400">
            A collection of my development projects and experiments,
            fetched directly from my GitHub repositories.
          </p>
        </motion.div>

        {/* Loading */}
        {loading && (
          <div className="py-20 text-center text-gray-400">
            <div className="mx-auto mb-5 h-10 w-10 animate-spin rounded-full border-2 border-blue-500/20 border-t-blue-500" />
            Fetching GitHub projects...
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-8 text-center text-red-400">
            {error}
          </div>
        )}

        {/* Empty */}
        {!loading && !error && repos.length === 0 && (
          <div className="rounded-3xl border border-white/10 bg-[#0d121d] p-12 text-center">
            <FolderCode size={40} className="mx-auto mb-5 text-blue-400" />
            <h3 className="text-xl font-semibold">
              Projects Coming Soon
            </h3>
            <p className="mt-3 text-gray-400">
              New projects are currently in development.
            </p>
          </div>
        )}

        {/* Project Cards */}
        {!loading && !error && repos.length > 0 && (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {repos.map((repo, index) => (
              <motion.article
                key={repo.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="group flex flex-col rounded-3xl border border-white/10 bg-[#0d121d] p-7 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/40 hover:bg-[#111827]"
              >
                <div className="mb-7 flex items-center justify-between">
                  <div className="rounded-xl border border-blue-500/20 bg-blue-500/10 p-3 text-blue-400">
                    <FolderCode size={24} />
                  </div>

                  <Code2 size={22} className="text-gray-500 group-hover:text-blue-400" />
                </div>

                <h3 className="mb-3 break-words text-xl font-bold group-hover:text-blue-400">
                  {repo.name}
                </h3>

                <p className="mb-7 flex-grow text-sm leading-7 text-gray-400">
                  {repo.description || 'No description available.'}
                </p>

                {repo.language && (
                  <div className="mb-5">
                    <span className="rounded-lg border border-blue-500/20 bg-blue-500/10 px-3 py-2 text-xs text-blue-400">
                      {repo.language}
                    </span>
                  </div>
                )}

                <div className="mb-6 flex gap-5 text-sm text-gray-400">
                  <span className="flex items-center gap-2">
                    <Star size={15} />
                    {repo.stargazers_count}
                  </span>

                  <span className="flex items-center gap-2">
                    <GitFork size={15} />
                    {repo.forks_count}
                  </span>
                </div>

                <div className="flex flex-wrap gap-5 border-t border-white/10 pt-5">
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-gray-400 transition hover:text-blue-400"
                  >
                    View Code
                    <ExternalLink size={15} />
                  </a>

                  {repo.homepage && (
                    <a
                      href={repo.homepage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-gray-400 transition hover:text-blue-400"
                    >
                      Live Demo
                      <ExternalLink size={15} />
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {/* GitHub Profile */}
        <div className="mt-16 rounded-3xl border border-white/10 bg-gradient-to-r from-blue-500/10 via-[#0d121d] to-violet-500/10 p-8 text-center sm:p-12">
          <h3 className="text-2xl font-bold sm:text-3xl">
            Explore My GitHub
          </h3>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-400">
            Explore more of my repositories, coding experiments
            and development journey.
          </p>

          <a
            href={`https://github.com/${GITHUB_USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-3 rounded-full bg-blue-600 px-7 py-3.5 font-medium transition hover:-translate-y-1 hover:bg-blue-500"
          >
            <Code2 size={19} />
            Visit GitHub Profile
            <ExternalLink size={16} />
          </a>
        </div>

      </div>
    </section>
  )
}

export default Projects