import Navbar from "../components/Navbar";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080b12] text-white">
      <Navbar />

      {/* ================= HERO ================= */}
      <section
        id="home"
        className="relative flex min-h-screen items-center overflow-hidden pt-24"
      >
        {/* Background Glow */}
        <div className="pointer-events-none absolute left-[-120px] top-32 h-80 w-80 rounded-full bg-blue-600/10 blur-3xl" />

        <div className="pointer-events-none absolute bottom-[-100px] right-[-100px] h-96 w-96 rounded-full bg-purple-600/10 blur-3xl" />

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 px-6 py-20 md:grid-cols-2">

          {/* LEFT */}
          <div className="text-center md:text-left">
            <p className="mb-4 text-lg font-medium text-blue-400">
              Hello, I&apos;m
            </p>

            <h1 className="text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
              Nitsuh
              <span className="block text-gray-200">
                Tigu
              </span>
            </h1>

            <h2 className="mt-6 text-2xl font-semibold text-gray-400 sm:text-3xl">
              Full Stack Developer
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-gray-500 sm:text-lg md:mx-0">
              I build modern, scalable and user-friendly web
              and mobile applications using modern technologies.
            </p>

            {/* Buttons */}
            <div className="mt-10 flex flex-wrap justify-center gap-4 md:justify-start">
              <Link
                href="/projects"
                className="rounded-lg bg-blue-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
              >
                View My Work
              </Link>

              <Link
                href="/contact"
                className="rounded-lg border border-white/15 px-7 py-3.5 font-semibold text-gray-200 transition hover:border-blue-500 hover:text-blue-400"
              >
                Contact Me
              </Link>
            </div>

            {/* Social Links */}
            <div className="mt-10 flex justify-center gap-7 md:justify-start">
              <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-gray-500 transition hover:text-white"
              >
                GitHub
              </a>

              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-gray-500 transition hover:text-blue-400"
              >
                LinkedIn
              </a>
            </div>
          </div>

          {/* RIGHT PROFILE */}
          <div className="flex justify-center md:justify-end">
            <div className="relative">

              {/* Glow */}
              <div className="absolute -inset-8 rounded-[2.5rem] bg-blue-500/20 blur-3xl" />

              {/* Profile Card */}
              <div className="relative h-[420px] w-[340px] overflow-hidden rounded-[2rem] border border-white/10 bg-[#111827] shadow-2xl shadow-blue-500/10 sm:h-[480px] sm:w-[380px]">

                <Image
                  src="/images/photo_5924826283424550488_y.jpg"
                  alt="Nitsuh Tigu - Full Stack Developer"
                  fill
                  priority
                  sizes="(max-width: 640px) 340px, 380px"
                  className="object-cover object-center transition duration-700 hover:scale-105"
                />

                {/* Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

                {/* Image Information */}
                <div className="absolute bottom-7 left-7">
                  <p className="text-sm font-medium text-blue-400">
                    Full Stack Developer
                  </p>

                  <h3 className="mt-1 text-2xl font-bold text-white">
                    Nitsuh Tigu
                  </h3>
                </div>
              </div>

              {/* Projects Badge */}
              <div className="absolute -bottom-6 -left-5 rounded-2xl border border-white/10 bg-[#111827] px-6 py-4 shadow-xl sm:-left-8">
                <p className="text-2xl font-bold text-blue-400">
                  3+
                </p>

                <p className="text-sm text-gray-400">
                  Projects
                </p>
              </div>

              {/* Developer Badge */}
              <div className="absolute -right-5 top-8 rounded-2xl border border-white/10 bg-[#111827] px-5 py-3 shadow-xl sm:-right-8">
                <p className="text-sm font-semibold text-white">
                  🚀 Developer
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ================= QUICK INTRO ================= */}
      <section className="border-t border-white/5 px-6 py-24">
        <div className="mx-auto max-w-7xl">

          <div className="grid gap-6 md:grid-cols-3">

            {/* About */}
            <Link
              href="/about"
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition hover:-translate-y-2 hover:border-blue-500/40"
            >
              <p className="text-sm text-blue-400">
                01
              </p>

              <h3 className="mt-3 text-2xl font-bold">
                About Me
              </h3>

              <p className="mt-4 leading-7 text-gray-500">
                Learn more about me, my background and my
                development journey.
              </p>

              <p className="mt-6 text-sm font-semibold text-blue-400 group-hover:text-blue-300">
                Learn More →
              </p>
            </Link>

            {/* Skills */}
            <Link
              href="/skills"
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition hover:-translate-y-2 hover:border-blue-500/40"
            >
              <p className="text-sm text-blue-400">
                02
              </p>

              <h3 className="mt-3 text-2xl font-bold">
                My Skills
              </h3>

              <p className="mt-4 leading-7 text-gray-500">
                Explore the technologies and tools I use to
                build modern applications.
              </p>

              <p className="mt-6 text-sm font-semibold text-blue-400 group-hover:text-blue-300">
                View Skills →
              </p>
            </Link>

            {/* Projects */}
            <Link
              href="/projects"
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition hover:-translate-y-2 hover:border-blue-500/40"
            >
              <p className="text-sm text-blue-400">
                03
              </p>

              <h3 className="mt-3 text-2xl font-bold">
                My Projects
              </h3>

              <p className="mt-4 leading-7 text-gray-500">
                Check out some of the applications and
                systems I have built.
              </p>

              <p className="mt-6 text-sm font-semibold text-blue-400 group-hover:text-blue-300">
                View Projects →
              </p>
            </Link>

          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="border-t border-white/5 px-6 py-28">
        <div className="mx-auto max-w-4xl text-center">

          <p className="text-sm font-medium text-blue-400">
            HAVE A PROJECT?
          </p>

          <h2 className="mt-4 text-4xl font-bold sm:text-5xl">
            Let&apos;s Build Something Great
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-500">
            I&apos;m always interested in building useful,
            modern and scalable digital products.
          </p>

          <Link
            href="/contact"
            className="mt-10 inline-flex rounded-lg bg-blue-600 px-8 py-4 font-semibold text-white transition hover:bg-blue-700"
          >
            Let&apos;s Work Together
          </Link>

        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="border-t border-white/5 px-6 py-8">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-sm text-gray-500">
            © 2026 Nitsuh Tigu. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}