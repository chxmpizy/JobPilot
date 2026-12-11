import Logo from "../logo";
import { HomeContent, Lang } from "./content";
import LanguageSwitch from "./language-switch";

const HomeFooter = ({ lang, t }: { lang: Lang; t: HomeContent }) => (
    <footer className="border-t bg-card/40">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-8 gap-y-4 px-4 py-10 text-sm">
            <div className="grid gap-2">
                <Logo />
                <p className="text-muted-foreground">{t.footer.tagline}</p>
            </div>
            <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 text-muted-foreground">
                <a href="#features" className="hover:text-foreground">{t.nav.features}</a>
                <a href="#how" className="hover:text-foreground">{t.nav.how}</a>
                <a href="#faq" className="hover:text-foreground">{t.nav.faq}</a>
                <a href="https://github.com/chxmpizy/JobPilot" target="_blank" rel="noreferrer" className="hover:text-foreground">
                    {t.footer.source}
                </a>
            </nav>
            <div className="ml-auto">
                <LanguageSwitch lang={lang} label={t.nav.language} />
            </div>
        </div>
    </footer>
);

export default HomeFooter;
