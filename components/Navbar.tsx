import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-[#080b12]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-bold tracking-tight"
        >
          N<span className="text-blue-500">.</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <Link
            href="/"
            className="text-sm font-medium text-gray-400 transition hover:text-blue-400"
          >
            Home
          </Link>

          <Link
            href="/about"
            className="text-sm font-medium text-gray-400 transition hover:text-blue-400"
          >
            About
          </Link>

          <Link
            href="/skills"
            className="text-sm font-medium text-gray-400 transition hover:text-blue-400"
          >
            Skills
          </Link>

          <Link
            href="/projects"
            className="text-sm font-medium text-gray-400 transition hover:text-blue-400"
          >
            Projects
          </Link>

          <Link
            href="/contact"
            className="text-sm font-medium text-gray-400 transition hover:text-blue-400"
          >
            Contact
          </Link>
        </div>

        {/* Let's Talk */}
        <Link
          href="/contact"
          className="rounded-full border border-blue-500/60 px-5 py-2 text-sm font-medium text-blue-400 transition hover:bg-blue-500 hover:text-white"
        >
          Let&apos;s Talk
        </Link>
      </div>
    </nav>
  );
}