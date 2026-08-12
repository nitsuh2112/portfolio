import Link from "next/link";
import Navbar from "../../components/Navbar";
const skills = [
  {
    category: "Frontend",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js", "REST API", "Authentication", "JWT"],
  },
  {
    category: "Database",
    items: ["MongoDB", "PostgreSQL", "Prisma", "Mongoose"],
  },
  {
    category: "Mobile",
    items: ["Flutter", "Dart", "Responsive UI", "API Integration"],
  },
  {
    category: "Tools",
    items: ["Git", "GitHub", "VS Code", "Render", "Postman"],
  },
  {
    category: "Other",
    items: ["Socket.io", "Cloudinary", "Docker", "API Design"],
  },
];

export default function SkillsPage() {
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
            <Link href="/skills" className="text-blue-400">Skills</Link>
            <Link href="/projects" className="text-gray-400 hover:text-blue-400">Projects</Link>
            <Link href="/contact" className="text-gray-400 hover:text-blue-400">Contact</Link>
          </div>
        </div>
      </nav>

      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-medium text-blue-400">02. SKILLS</p>

          <h1 className="mt-4 text-5xl font-bold sm:text-6xl">
            Technologies I
            <span className="text-blue-500"> work with.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-500">
            A collection of technologies and tools I use to design,
            develop and deploy modern applications.
          </p>

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {skills.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition hover:-translate-y-1 hover:border-blue-500/40"
              >
                <h2 className="text-xl font-bold text-white">
                  {group.category}
                </h2>

                <div className="mt-6 flex flex-wrap gap-3">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-gray-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}