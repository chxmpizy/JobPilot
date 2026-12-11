import Link from "next/link";
import { HomeContent } from "./content";
import FeatureIcon from "./icons";
import { HeroItem, HeroSequence, RevealGroup, RevealItem } from "./motion";
import ProductPreview from "./product-preview";

const primaryButton =
    "inline-flex h-11 items-center justify-center rounded-lg bg-primary px-5 font-medium text-primary-foreground outline-none transition-colors hover:bg-primary/85 focus-visible:ring-3 focus-visible:ring-ring/50";
const secondaryButton =
    "inline-flex h-11 items-center justify-center rounded-lg border bg-card px-5 font-medium outline-none transition-colors hover:bg-secondary focus-visible:ring-3 focus-visible:ring-ring/50";

const SectionTitle = ({
    id,
    children,
}: {
    id: string;
    children: React.ReactNode;
}) => (
    // scroll-mt-24: กดลิงก์ #features แล้วหัวข้อหยุดใต้แถบด้านบน ไม่ถูกแถบที่ติดอยู่บังไว้
    <h2
        id={id}
        className="scroll-mt-24 text-center text-2xl font-bold tracking-tight sm:text-3xl"
    >
        {children}
    </h2>
);

export const Hero = ({ t }: { t: HomeContent }) => (
    <section className="mx-auto max-w-6xl px-4 pt-16 pb-20 text-center sm:pt-24">
        <HeroSequence className="grid justify-items-center gap-8">
            <HeroItem>
                <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
                    <span className="bg-linear-to-r from-primary to-[#8ea4ff] bg-clip-text text-transparent">
                        {t.hero.title1}
                    </span>
                    <br />
                    {t.hero.title2}
                </h1>
            </HeroItem>
            <HeroItem>
                <p className="max-w-xl text-lg text-balance text-muted-foreground">
                    {t.hero.sub}
                </p>
            </HeroItem>
            <HeroItem className="flex flex-wrap justify-center gap-3">
                <Link href="/register" className={primaryButton}>
                    {t.hero.primary}
                </Link>
                <Link href="/login" className={secondaryButton}>
                    {t.hero.secondary}
                </Link>
            </HeroItem>
            <HeroItem className="mt-6 w-full max-w-5xl">
                <ProductPreview t={t} />
            </HeroItem>
        </HeroSequence>
    </section>
);

export const Problem = ({ t }: { t: HomeContent }) => (
    <section
        aria-labelledby="problem-title"
        className="mx-auto max-w-6xl px-4 py-16"
    >
        <SectionTitle id="problem-title">{t.problem.title}</SectionTitle>
        <RevealGroup as="ul" className="mt-10 grid gap-3 md:grid-cols-3">
            {t.problem.items.map((item) => (
                <RevealItem
                    as="li"
                    key={item}
                    className="rounded-xl border bg-card p-5 text-muted-foreground"
                >
                    &ldquo;{item}&rdquo;
                </RevealItem>
            ))}
        </RevealGroup>
        <p className="mt-8 text-center text-lg font-medium">
            {t.problem.answer}
        </p>
    </section>
);

export const Features = ({ t }: { t: HomeContent }) => (
    <section
        aria-labelledby="features"
        className="mx-auto max-w-6xl px-4 py-16"
    >
        <SectionTitle id="features">{t.features.title}</SectionTitle>
        <RevealGroup className="mt-10 grid gap-4 sm:grid-cols-2">
            {t.features.items.map((item) => (
                <RevealItem
                    as="article"
                    key={item.title}
                    className="rounded-2xl border bg-card p-6"
                >
                    <span className="grid size-10 place-items-center rounded-lg bg-primary/15 text-primary">
                        <FeatureIcon name={item.icon} />
                    </span>
                    <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
                    <p className="mt-1.5 text-muted-foreground">{item.text}</p>
                </RevealItem>
            ))}
        </RevealGroup>
    </section>
);

export const Steps = ({ t }: { t: HomeContent }) => (
    <section aria-labelledby="how" className="mx-auto max-w-6xl px-4 py-16">
        <SectionTitle id="how">{t.steps.title}</SectionTitle>
        <RevealGroup as="ol" className="mt-10 grid gap-4 md:grid-cols-3">
            {t.steps.items.map((item, index) => (
                <RevealItem
                    as="li"
                    key={item.title}
                    className="rounded-2xl border bg-card p-6"
                >
                    <span className="grid size-8 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                        {index + 1}
                    </span>
                    <h3 className="mt-4 font-semibold">{item.title}</h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">
                        {item.text}
                    </p>
                </RevealItem>
            ))}
        </RevealGroup>
    </section>
);

// ใช้ <details> ของ HTML: เปิด-ปิดได้เอง ใช้คีย์บอร์ดได้ ไม่ต้องเขียน JavaScript
export const Faq = ({ t }: { t: HomeContent }) => (
    <section aria-labelledby="faq" className="mx-auto max-w-3xl px-4 py-16">
        <SectionTitle id="faq">{t.faq.title}</SectionTitle>
        <div className="mt-10 grid gap-3">
            {t.faq.items.map((item) => (
                <details
                    key={item.q}
                    className="group rounded-xl border bg-card px-5 py-4"
                >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium [&::-webkit-details-marker]:hidden">
                        {item.q}
                        <span
                            aria-hidden
                            className="text-muted-foreground transition-transform group-open:rotate-45"
                        >
                            +
                        </span>
                    </summary>
                    <p className="mt-3 text-muted-foreground">{item.a}</p>
                </details>
            ))}
        </div>
    </section>
);

export const FinalCta = ({ t }: { t: HomeContent }) => (
    <section className="mx-auto max-w-6xl px-4 py-16">
        <RevealGroup>
            <RevealItem className="grid justify-items-center gap-6 rounded-2xl border bg-card px-6 py-14 text-center">
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                    {t.cta.title}
                </h2>
                <Link href="/register" className={primaryButton}>
                    {t.cta.button}
                </Link>
            </RevealItem>
        </RevealGroup>
    </section>
);
