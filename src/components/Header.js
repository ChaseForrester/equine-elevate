"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
    { href: "/plays/", label: "Plays" },
    { href: "/reality/", label: "Reality check" },
    { href: "/start/", label: "Start this week" },
];

export default function Header() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);

    const isActive = (href) => {
        if (href === "/plays/") {
            return pathname === "/plays/" || pathname.startsWith("/plays/");
        }
        return pathname === href;
    };

    return (
        <header className="site-header">
            <div className="container header-inner">
                <Link href="/" className="logo" onClick={() => setOpen(false)}>
                    <span className="logo-mark" aria-hidden="true" />
                    Equine Elevate
                </Link>

                <button
                    type="button"
                    className="nav-toggle"
                    aria-expanded={open}
                    aria-controls="site-nav"
                    onClick={() => setOpen((value) => !value)}
                >
                    <span className="sr-only">Menu</span>
                    <span />
                    <span />
                </button>

                <nav id="site-nav" className={open ? "site-nav is-open" : "site-nav"}>
                    {links.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={isActive(link.href) ? "is-active" : undefined}
                            onClick={() => setOpen(false)}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <Link href="/start/" className="btn btn-primary nav-cta" onClick={() => setOpen(false)}>
                        Open the plan
                    </Link>
                </nav>
            </div>
        </header>
    );
}
