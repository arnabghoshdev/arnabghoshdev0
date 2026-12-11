"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menuItems = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Skills", href: "/skills" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="site-header__top">
        <Link href="/" className="site-brand" aria-label="Arnab Ghosh, home">
          <span className="site-brand__mark" aria-hidden="true">
            AG
          </span>
          <span>Arnab Ghosh</span>
        </Link>
        <a
          className="resume-button"
          href="/Arnab%20Ghosh%20Resume.pdf"
          download="Arnab Ghosh Resume.pdf"
        >
          Résumé <span aria-hidden="true">↗</span>
        </a>
      </div>
      <nav className="site-nav" aria-label="Main navigation">
        {menuItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`site-nav__link${active ? " is-active" : ""}`}
            >
              {item.name}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
