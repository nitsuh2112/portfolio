import Link from "next/link";
import Navbar from "../../components/Navbar";
const projects = [
  {
    icon: "🏨",
    title: "Hotel Management System",
    description:
      "A modern hotel management application for managing hotels, rooms, bookings and administrative operations.",
    technologies: ["Flutter", "Node.js", "MongoDB", "Dio"],
  },
  {
    icon: "💬",
    title: "Social Media Platform",
    description:
      "A full-stack social platform featuring authentication, posts, stories, notifications and real-time functionality.",
    technologies: ["Next.js", "Node.js", "MongoDB", "Socket.io"],
  },
  {
    icon: "🎓",
    title: "EduHub LMS",
    description:
      "An AI-enhanced learning management platform designed to provide modern online education experiences.",
    technologies: ["React", "Node.js", "PostgreSQL", "Python"],
  },
  {
    icon: "💰",
    title: "GebetaFund",
    description:
      "A crowdfunding platform concept designed to connect projects and supporters through digital payments.",
    technologies: ["React", "Node.js", "PostgreSQL", "Payments"],
  },
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-[#080b12] text-white">
      <nav className="border-b border-white/10 bg-[#080b12]/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-2xl font-bold">
            N<span className="text-blue-500">.</span>
          </Link>

          <div className="hidden gap-8 md:flex">
            <Link href="/" className="text-gray-400 hover:text-blue-400">Home</Link>
            <Link href="/about" className="text-gray-400 hover:text-blue-400">About</Link>
            <Link href="/skills" className="text-gray-400 hover:text-blue-400">Skills</Link>
            <Link href="/projects" className="text-blue-400">Projects</Link>
            <Link href="/contact" className="text-gray-400 hover:text-blue-400">Contact</Link>
          </div>
        </div>
      </nav>

      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-medium text-blue-400">03. PROJECTS</p>

          <h1 className="mt-4 text-5xl font-bold sm:text-6xl">
            Things I&apos;ve
            <span className="text-blue-500"> built.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-500">
            Selected projects that demonstrate my experience with
            web development, mobile applications and backend systems.
          </p>

          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.title}
                className="group rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition hover:-translate-y-2 hover:border-blue-500/40"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-2xl">
                    {project.icon}
                  </div>

                  <span className="text-gray-600 transition group-hover:text-blue-400">
                    ↗
                  </span>
                </div>

                <h2 className="mt-7 text-2xl font-bold">
                  {project.title}
                </h2>

                <p className="mt-4 leading-8 text-gray-500">
                  {project.description}
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}