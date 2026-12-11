import { STATUS_STYLE } from "../../libs/status";
import { Status, STATUSES } from "../../libs/types";
import { HomeContent } from "./content";
import { GrowSegment } from "./motion";

// ข้อมูลตัวอย่าง (บริษัทสมมติ) ไว้โชว์หน้าตาแอป ไม่ได้ดึงจาก API และกดหรือลากไม่ได้
const SAMPLE: Record<Status, { company: string; position: string }[]> = {
    interested: [
        { company: "Siam Cloud", position: "DevOps Engineer" },
        { company: "Lanna Tech", position: "Cloud Engineer" },
    ],
    applied: [
        { company: "Mekong Digital", position: "Junior DevOps" },
        { company: "Isan Data", position: "Platform Engineer" },
    ],
    interview: [{ company: "Bangkok AI Studio", position: "AI Engineer" }],
    offer: [{ company: "Doi Suthep Solutions", position: "DevOps Engineer" }],
    rejected: [{ company: "Ayutthaya Online", position: "Backend Developer" }],
};

const ProductPreview = ({ t }: { t: HomeContent }) => (
    <div
        role="img"
        aria-label={t.hero.previewLabel}
        className="w-full rounded-2xl border bg-card p-4 shadow-2xl shadow-black/40 sm:p-6"
    >
        <div className="flex h-2.5 gap-0.5 overflow-hidden rounded-full">
            {STATUSES.map((status, index) => (
                <GrowSegment
                    key={status}
                    index={index}
                    grow={SAMPLE[status].length}
                    className={STATUS_STYLE[status].dot}
                />
            ))}
        </div>
        {/* มือถือแสดง 2 คอลัมน์แรก จอกลางขึ้นไปแสดงครบ 5 คอลัมน์ */}
        <div className="mt-5 grid grid-cols-2 gap-3 text-left md:grid-cols-5">
            {STATUSES.map((status, index) => (
                <div
                    key={status}
                    className={`rounded-xl border bg-background/60 p-2.5 ${index > 1 ? "hidden md:block" : ""}`}
                >
                    <p className="mb-2 flex items-center gap-2 text-xs font-semibold">
                        <span
                            className={`size-2 rounded-full ${STATUS_STYLE[status].dot}`}
                        />
                        {t.status[status]}
                        <span className="ml-auto font-normal text-muted-foreground">
                            {SAMPLE[status].length}
                        </span>
                    </p>
                    <div className="grid gap-1.5">
                        {SAMPLE[status].map((item) => (
                            <div
                                key={item.company}
                                className={`rounded-md border border-l-4 bg-secondary px-2 py-1.5 ${STATUS_STYLE[status].edge}`}
                            >
                                <p className="truncate text-xs font-semibold">
                                    {item.company}
                                </p>
                                <p className="truncate text-[11px] text-muted-foreground">
                                    {item.position}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    </div>
);

export default ProductPreview;
