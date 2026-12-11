import Link from "next/link";
import Logo from "../logo";
import { HomeContent, Lang } from "./content";
import LanguageSwitch from "./language-switch";

const HomeHeader = ({ lang, t }: { lang: Lang; t: HomeContent }) => (
    <header className="sticky top-0 z-20 border-b bg-background/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4">
            <Logo href={lang === "th" ? "/" : "/?lang=en"} />
            <nav aria-label="Sections" className="ml-6 hidden gap-1 text-sm md:flex">
                {[
                    { href: "#features", label: t.nav.features },
                    { href: "#how", label: t.nav.how },
                    { href: "#faq", label: t.nav.faq },
                ].map(({ href, label }) => (
                    <a key={href} href={href} className="rounded-md px-3 py-1.5 text-muted-foreground hover:text-foreground">
                        {label}
                    </a>
                ))}
            </nav>
            <div className="ml-auto flex items-center gap-3">
                <LanguageSwitch lang={lang} label={t.nav.language} />
                <Link
                    href="/login"
                    className="inline-flex h-8 items-center rounded-lg border border-primary/70 px-3 text-sm font-medium hover:border-primary hover:bg-primary/15"
                >
                    {t.nav.login}
                </Link>
            </div>
        </div>
    </header>
);

export default HomeHeader;
