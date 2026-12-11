import Link from "next/link";
import { Lang } from "./content";

// สลับภาษาด้วยลิงก์ธรรมดา: /?lang=en คืออังกฤษ, / คือไทย (ค่าเริ่มต้น) แชร์ลิงก์ต่อได้ด้วย
const LanguageSwitch = ({ lang, label }: { lang: Lang; label: string }) => (
    <nav aria-label={label} className="flex rounded-md border p-0.5 text-xs">
        {(["th", "en"] as const).map((option) => (
            <Link
                key={option}
                href={option === "th" ? "/" : "/?lang=en"}
                hrefLang={option}
                aria-current={lang === option ? "true" : undefined}
                className={`rounded px-2 py-1 font-medium outline-none focus-visible:ring-3 focus-visible:ring-ring/40 ${
                    lang === option ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
            >
                {option.toUpperCase()}
            </Link>
        ))}
    </nav>
);

export default LanguageSwitch;
