import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[var(--navy)]/95 backdrop-blur-md">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="group flex items-center gap-3">
          <span
            className="flex h-9 w-9 items-center justify-center rounded-sm bg-[var(--gold)]/20 text-sm font-bold text-[var(--gold)] ring-1 ring-[var(--gold)]/40"
            aria-hidden
          >
            AF
          </span>
          <span className="font-display text-xl font-semibold tracking-tight text-white">
            Aurora Finservice
          </span>
        </Link>

        <div className="hidden sm:flex items-center gap-6 md:gap-8">
          <Link href="/" className="nav-link">
            Home
          </Link>
          <Link href="/services" className="nav-link">
            Services
          </Link>
          <Link href="/about" className="nav-link">
            About Us
          </Link>
        </div>
      </nav>
    </header>
  );
}
