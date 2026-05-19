import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[var(--navy)] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <p className="font-display text-2xl font-semibold tracking-tight">
              Aurora Finservice
            </p>
            <p className="mt-4 text-sm text-white/70 max-w-md leading-relaxed">
              Trusted BFSI solutions for individuals, startups, and enterprises.
              Built on integrity, expertise, and long-term partnership.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--gold)] mb-4">
              Navigate
            </p>
            <ul className="space-y-3 text-sm text-white/75">
              <li>
                <Link href="/" className="hover:text-[var(--gold-light)] transition">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-[var(--gold-light)] transition"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[var(--gold-light)] transition">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--gold)] mb-4">
              Contact
            </p>
            <ul className="space-y-3 text-sm text-white/75">
              <li>info@aurorafinservice.com</li>
              <li>+1 (800) 555-0199</li>
              <li>Mon–Fri, 9:00 AM – 6:00 PM EST</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-4 text-xs text-white/50">
          <p>© {year} Aurora Finservice. All rights reserved.</p>
          <p>Member FDIC · Equal Housing Lender</p>
        </div>
      </div>
    </footer>
  );
}
