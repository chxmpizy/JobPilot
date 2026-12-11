import Link from "next/link";

// โลโก้ JobPilot: สี่เหลี่ยมน้ำเงินมีตัว J + ชื่อแอป
const Logo = ({ href }: { href?: string }) => {
    const content = (
        <>
            <span
                aria-hidden
                className="grid size-7 place-items-center rounded-md bg-primary text-sm font-bold text-primary-foreground"
            >
                J
            </span>
            <span className="font-semibold">JobPilot</span>
        </>
    );
    return href ? (
        <Link href={href} className="flex items-center gap-2 rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/40">
            {content}
        </Link>
    ) : (
        <div className="flex items-center gap-2">{content}</div>
    );
};

export default Logo;
