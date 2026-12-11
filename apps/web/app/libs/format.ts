const DAY = 24 * 60 * 60 * 1000;

// "2026-12-05" → วันที่ตามเวลาท้องถิ่น (new Date("2026-12-05") จะถือเป็นเวลา UTC ทำให้วันเพี้ยนได้)
const parseDate = (value: string) => {
    const [year, month, day] = value.split("-").map(Number);
    return new Date(year!, month! - 1, day!);
};

export const formatFullDate = (value: string) =>
    new Intl.DateTimeFormat("th-TH", { dateStyle: "long" }).format(parseDate(value));

// บอกเป็นระยะเวลาเมื่อไม่นาน แล้วเปลี่ยนเป็นวันที่เมื่อนานกว่าสัปดาห์
export const formatApplied = (value: string | null, today = new Date()) => {
    if (!value) return "ยังไม่ได้สมัคร";
    const date = parseDate(value);
    const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const days = Math.round((start.getTime() - date.getTime()) / DAY);
    if (days === 0) return "สมัครวันนี้";
    if (days === 1) return "สมัครเมื่อวาน";
    if (days > 1 && days < 7) return `สมัคร ${days} วันก่อน`;
    const sameYear = date.getFullYear() === today.getFullYear();
    const formatted = new Intl.DateTimeFormat("th-TH", {
        day: "numeric",
        month: "short",
        year: sameYear ? undefined : "numeric",
    }).format(date);
    return `สมัคร ${formatted}`;
};

// แสดงลิงก์เฉพาะ http/https กันลิงก์ javascript: ที่อาจแฝงมากับข้อมูล
export const safeUrl = (value: string | null) =>
    value && /^https?:\/\//i.test(value) ? value : null;
