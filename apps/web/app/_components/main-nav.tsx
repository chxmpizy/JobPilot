"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
    { href: "/applications", label: "ใบสมัคร" },
    { href: "/board", label: "บอร์ด" },
];

const MainNav = () => {
    const pathname = usePathname();

    return (
        <nav aria-label="เมนูหลัก" className="flex gap-1">
            {LINKS.map(({ href, label }) => {
                const active = pathname.startsWith(href);
                return (
                    <Link
                        key={href}
                        href={href}
                        aria-current={active ? "page" : undefined}
                        className={`rounded-md px-3 py-1.5 text-sm outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/40 ${
                            active
                                ? "bg-primary/15 font-medium text-foreground"
                                : "text-muted-foreground hover:text-foreground"
                        }`}
                    >
                        {label}
                    </Link>
                );
            })}
        </nav>
    );
};

export default MainNav;
