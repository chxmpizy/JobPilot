import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { CONTENT, Lang } from "./_components/home/content";
import HomeFooter from "./_components/home/home-footer";
import HomeHeader from "./_components/home/home-header";
import { HomeMotion } from "./_components/home/motion";
import {
    Faq,
    Features,
    FinalCta,
    Hero,
    Problem,
    Steps,
} from "./_components/home/sections";
import { getOptionalMe } from "./libs/server-api";

type Props = { searchParams: Promise<{ lang?: string | string[] }> };

// ?lang=en คืออังกฤษ ค่าอื่นทั้งหมดเป็นไทย
const getLang = async ({ searchParams }: Props): Promise<Lang> =>
    (await searchParams).lang === "en" ? "en" : "th";

// ชื่อแท็บเปลี่ยนตามภาษาด้วย
export const generateMetadata = async (props: Props): Promise<Metadata> => {
    const t = CONTENT[await getLang(props)];
    return {
        title: { absolute: `JobPilot | ${t.footer.tagline}` },
        description: t.hero.sub,
    };
};

// หน้าแรก: คนที่ login อยู่แล้วไปหน้าใบสมัครเหมือนเดิม คนที่ยังไม่ login เห็นหน้าแนะนำแอป
const Home = async (props: Props) => {
    if (await getOptionalMe()) redirect("/applications");

    const lang = await getLang(props);
    const t = CONTENT[lang];

    return (
        <HomeMotion>
            <div lang={lang} className="min-h-svh">
                <HomeHeader lang={lang} t={t} />
                <main>
                    <Hero t={t} />
                    <Problem t={t} />
                    <Features t={t} />
                    <Steps t={t} />
                    <Faq t={t} />
                    <FinalCta t={t} />
                </main>
                <HomeFooter lang={lang} t={t} />
            </div>
        </HomeMotion>
    );
};

export default Home;
