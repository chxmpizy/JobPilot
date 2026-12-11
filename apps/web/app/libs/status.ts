import { Status } from "./types";

// เขียน class เต็ม ๆ ไว้ตรงนี้ Tailwind จึงหาเจอตอน build (ห้ามต่อ string เป็น `bg-status-${status}`)
export const STATUS_STYLE: Record<Status, { label: string; dot: string; edge: string }> = {
    interested: { label: "สนใจ", dot: "bg-status-interested", edge: "border-l-status-interested" },
    applied: { label: "สมัครแล้ว", dot: "bg-status-applied", edge: "border-l-status-applied" },
    interview: { label: "สัมภาษณ์", dot: "bg-status-interview", edge: "border-l-status-interview" },
    offer: { label: "ได้ข้อเสนอ", dot: "bg-status-offer", edge: "border-l-status-offer" },
    rejected: { label: "ไม่ผ่าน", dot: "bg-status-rejected", edge: "border-l-status-rejected" },
};
