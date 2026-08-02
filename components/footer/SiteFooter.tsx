import Image from "next/image";
import Link from "next/link";

const columns = [
  {
    title: "Product",
    links: [
      { href: "/#quest", label: "Quest demo" },
      { href: "/#product", label: "Product" },
      { href: "/pricing", label: "Pricing" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/login", label: "Start free" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-panel">
      <div className="section-shell grid gap-10 py-14 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Link href="/" className="inline-flex items-center gap-2.5">
            <Image
              src="/brand/logo.png"
              alt=""
              width={32}
              height={32}
              className="h-8 w-8 object-contain"
            />
            <span className="font-display font-semibold tracking-[-0.02em] text-ink">
              Student Stat
            </span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            Socratic tutoring, adaptive practice, and earned progression in one
            visible learning state.
          </p>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <p className="data-label text-muted">{col.title.toUpperCase()}</p>
            <ul className="mt-4 flex flex-col">
              {col.links.map((link) => (
                <li key={link.href} className="border-b border-line">
                  <Link
                    href={link.href}
                    className="block py-2.5 text-sm text-muted transition-colors duration-150 hover:text-signal"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-line">
        <div className="section-shell flex flex-col gap-2 py-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Student Stat.</p>
          <p className="font-mono">LEARNING STATE, MADE VISIBLE</p>
        </div>
      </div>
    </footer>
  );
}
