import Link from "next/link";
import Navbar from "../../components/Navbar";

export default function ContactPage() {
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
            <Link href="/projects" className="text-gray-400 hover:text-blue-400">Projects</Link>
            <Link href="/contact" className="text-blue-400">Contact</Link>
          </div>
        </div>
      </nav>

      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-16 md:grid-cols-2">

            <div>
              <p className="text-sm font-medium text-blue-400">
                04. CONTACT
              </p>

              <h1 className="mt-4 text-5xl font-bold sm:text-6xl">
                Let&apos;s build
                <span className="block text-blue-500">
                  something great.
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-lg leading-8 text-gray-500">
                Have an idea, project or opportunity? Feel free to
                reach out. I&apos;d be happy to discuss it with you.
              </p>

              <div className="mt-10 space-y-5">
                <a
                  href="mailto:your-email@example.com"
                  className="block rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:border-blue-500/50"
                >
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="mt-1 text-white">
                    your-email@example.com
                  </p>
                </a>

                <a
                  href="https://github.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:border-blue-500/50"
                >
                  <p className="text-sm text-gray-500">GitHub</p>
                  <p className="mt-1 text-white">github.com</p>
                </a>

                <a
                  href="https://linkedin.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:border-blue-500/50"
                >
                  <p className="text-sm text-gray-500">LinkedIn</p>
                  <p className="mt-1 text-white">linkedin.com</p>
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
              <h2 className="text-2xl font-bold">
                Send me a message
              </h2>

              <form className="mt-8 space-y-5">
                <div>
                  <label className="mb-2 block text-sm text-gray-400">
                    Name
                  </label>
                  <input
                    type="text"
                    placeholder="Your name"
                    className="w-full rounded-xl border border-white/10 bg-[#080b12] px-4 py-3 text-white outline-none placeholder:text-gray-600 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-400">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/10 bg-[#080b12] px-4 py-3 text-white outline-none placeholder:text-gray-600 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-400">
                    Message
                  </label>
                  <textarea
                    rows={6}
                    placeholder="Tell me about your project..."
                    className="w-full resize-none rounded-xl border border-white/10 bg-[#080b12] px-4 py-3 text-white outline-none placeholder:text-gray-600 focus:border-blue-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-blue-600 px-6 py-3.5 font-semibold hover:bg-blue-700"
                >
                  Send Message
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}