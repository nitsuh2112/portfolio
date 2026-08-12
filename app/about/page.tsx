import Image from "next/image";
import Link from "next/link";
import Navbar from "../../components/Navbar";

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080b12] text-white">
      {/* ================= NAVBAR ================= */}
      <Navbar />

      {/* ================= HERO ================= */}
      <section className="relative px-6 pb-20 pt-32">
        {/* Background Glow */}
        <div className="pointer-events-none absolute left-[-120px] top-20 h-80 w-80 rounded-full bg-blue-600/10 blur-3xl" />

        <div className="pointer-events-none absolute right-[-120px] top-40 h-96 w-96 rounded-full bg-purple-600/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
            About Me
          </p>

          <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            I build modern digital experiences
            <span className="text-blue-400">
              {" "}that solve real problems.
            </span>
          </h1>

          <p className="mt-7 max-w-3xl text-lg leading-8 text-gray-400 sm:text-xl">
            I am a passionate Full Stack Developer focused on building
            modern web and mobile applications with clean design,
            reliable functionality, and great user experience.
          </p>
        </div>
      </section>

      {/* ================= ABOUT CONTENT ================= */}
      <section className="border-t border-white/5 px-6 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

          {/* IMAGE */}
          <div className="relative">
            {/* Glow */}
            <div className="absolute -inset-6 rounded-[2.5rem] bg-blue-500/10 blur-3xl" />

            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#111827] shadow-2xl shadow-blue-500/10">
              <Image
                src="/images/photo_5924826283424550488_y.jpg"
                alt="Nitsuh Tigu - Full Stack Developer"
                width={600}
                height={700}
                className="h-auto w-full object-cover transition duration-700 hover:scale-105"
                priority
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

              {/* Image Info */}
              <div className="absolute bottom-7 left-7">
                <p className="text-sm font-medium text-blue-400">
                  Full Stack Developer
                </p>

                <h2 className="mt-1 text-2xl font-bold">
                  Nitsuh Tigu
                </h2>
              </div>
            </div>
          </div>

          {/* TEXT */}
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
              Who I Am
            </p>

            <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
              Passionate about technology and development
            </h2>

            <p className="mt-6 text-lg leading-8 text-gray-400">
              I enjoy transforming ideas into practical and useful
              software solutions. My goal is to create applications
              that are not only visually attractive but also fast,
              scalable, reliable, and easy to use.
            </p>

            <p className="mt-5 text-lg leading-8 text-gray-500">
              I work with modern technologies across web and mobile
              development and continuously improve my skills by
              building real-world projects.
            </p>

            {/* STATS */}
            <div className="mt-9 grid grid-cols-2 gap-4 sm:grid-cols-3">

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:-translate-y-1 hover:border-blue-500/40">
                <h3 className="text-2xl font-bold text-blue-400">
                  Web
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  Development
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:-translate-y-1 hover:border-blue-500/40">
                <h3 className="text-2xl font-bold text-blue-400">
                  Mobile
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  Flutter Apps
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:-translate-y-1 hover:border-blue-500/40">
                <h3 className="text-2xl font-bold text-blue-400">
                  Full-Stack
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  Applications
                </p>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ================= WHAT I DO ================= */}
      <section className="border-t border-white/5 px-6 py-24">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
              What I Do
            </p>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Turning ideas into working products
            </h2>

            <p className="mt-5 max-w-2xl text-lg leading-8 text-gray-500">
              I combine modern technologies, clean architecture and
              thoughtful design to create useful digital products.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">

            {/* WEB */}
            <div className="group rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition duration-300 hover:-translate-y-2 hover:border-blue-500/50 hover:bg-blue-500/[0.04]">

              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-3xl">
                💻
              </div>

              <h3 className="text-xl font-bold">
                Web Development
              </h3>

              <p className="mt-4 leading-7 text-gray-500">
                Building responsive and modern websites and web
                applications using current technologies and
                scalable development practices.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-400">
                  Next.js
                </span>

                <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-400">
                  React
                </span>

                <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-400">
                  TypeScript
                </span>
              </div>
            </div>

            {/* MOBILE */}
            <div className="group rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition duration-300 hover:-translate-y-2 hover:border-blue-500/50 hover:bg-blue-500/[0.04]">

              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-3xl">
                📱
              </div>

              <h3 className="text-xl font-bold">
                Mobile Development
              </h3>

              <p className="mt-4 leading-7 text-gray-500">
                Creating cross-platform mobile applications with
                clean interfaces, useful functionality and reliable
                backend integration.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-400">
                  Flutter
                </span>

                <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-400">
                  Dart
                </span>

                <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-400">
                  REST API
                </span>
              </div>
            </div>

            {/* BACKEND */}
            <div className="group rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition duration-300 hover:-translate-y-2 hover:border-blue-500/50 hover:bg-blue-500/[0.04]">

              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-3xl">
                ⚙️
              </div>

              <h3 className="text-xl font-bold">
                Backend Development
              </h3>

              <p className="mt-4 leading-7 text-gray-500">
                Developing APIs, authentication systems, databases
                and reliable backend services for modern applications.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-400">
                  Node.js
                </span>

                <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-400">
                  Express
                </span>

                <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-400">
                  MongoDB
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= TECHNOLOGY ================= */}
      <section className="border-t border-white/5 px-6 py-24">
        <div className="mx-auto max-w-7xl">

          <div className="grid gap-10 md:grid-cols-2">

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
                My Approach
              </p>

              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                Build. Learn. Improve.
              </h2>

              <p className="mt-6 text-lg leading-8 text-gray-500">
                I believe good software is more than just code.
                It should solve a real problem, provide a great
                user experience and remain maintainable as it grows.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <p className="text-3xl">🚀</p>
                <h3 className="mt-4 font-bold">
                  Performance
                </h3>
                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Fast and efficient applications.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <p className="text-3xl">🎨</p>
                <h3 className="mt-4 font-bold">
                  Clean Design
                </h3>
                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Simple and user-friendly interfaces.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <p className="text-3xl">🔒</p>
                <h3 className="mt-4 font-bold">
                  Reliability
                </h3>
                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Stable and dependable solutions.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <p className="text-3xl">📈</p>
                <h3 className="mt-4 font-bold">
                  Scalability
                </h3>
                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Applications designed to grow.
                </p>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="px-6 pb-24 pt-10">
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-blue-500/20 bg-blue-500/[0.06] p-10 text-center sm:p-14">

          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
            Let&apos;s Connect
          </p>

          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            Let&apos;s build something great
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-500">
            Interested in working together or learning more about
            my projects and skills? I&apos;d love to hear from you.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">

            <Link
              href="/projects"
              className="rounded-lg border border-white/10 px-7 py-3.5 font-semibold text-gray-200 transition hover:border-blue-500 hover:text-blue-400"
            >
              View Projects
            </Link>

            <Link
              href="/contact"
              className="rounded-lg bg-blue-600 px-7 py-3.5 font-semibold text-white transition hover:bg-blue-700"
            >
              Contact Me
            </Link>

          </div>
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