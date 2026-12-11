"use client";

import { MotionConfig, motion, type Variants } from "motion/react";
import { ReactNode } from "react";

// ไฟล์เดียวที่ใช้ Motion: หน้าแรกยังเป็น Server Component ได้ แค่ห่อส่วนที่ต้องขยับด้วยตัวด้านล่าง

const EASE = [0.22, 1, 0.36, 1] as const; // เริ่มเร็วแล้วค่อย ๆ ช้าลงตอนจบ ดูนุ่ม

// ลูกแต่ละตัว: เลื่อนขึ้นจากด้านล่างเล็กน้อยพร้อมจางเข้า
const item: Variants = {
    hidden: { opacity: 0, y: 18 },
    show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

// แม่: ให้ลูกเริ่มทีละตัว ห่างกันนิดหน่อย (stagger)
const group = (gap: number): Variants => ({
    hidden: {},
    show: { transition: { staggerChildren: gap } },
});

// reducedMotion="user": ถ้าเครื่องตั้งค่าลดการเคลื่อนไหว Motion จะตัดการเลื่อนออก เหลือแค่จางเข้า
export const HomeMotion = ({ children }: { children: ReactNode }) => (
    <MotionConfig reducedMotion="user">{children}</MotionConfig>
);

type Props = { children: ReactNode; className?: string };

// Hero: เล่นครั้งเดียวตอนเปิดหน้า หัวข้อ → คำอธิบาย → ปุ่ม → ตัวอย่างแอป
export const HeroSequence = ({ children, className }: Props) => (
    <motion.div
        className={className}
        initial="hidden"
        animate="show"
        variants={group(0.12)}
    >
        {children}
    </motion.div>
);

export const HeroItem = ({ children, className }: Props) => (
    <motion.div className={className} variants={item}>
        {children}
    </motion.div>
);

// ส่วนอื่น ๆ: เล่นเมื่อเลื่อนมาเห็นราว 25% และเล่นแค่ครั้งแรก (once) เลื่อนกลับขึ้นไปจะไม่เล่นซ้ำ
type GroupTag = "div" | "ul" | "ol";
type ItemTag = "div" | "li" | "article";
const GROUPS = { div: motion.div, ul: motion.ul, ol: motion.ol };
const ITEMS = { div: motion.div, li: motion.li, article: motion.article };

export const RevealGroup = ({
    as = "div",
    children,
    className,
}: Props & { as?: GroupTag }) => {
    const Tag = GROUPS[as];
    return (
        <Tag
            className={className}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            variants={group(0.1)}
        >
            {children}
        </Tag>
    );
};

export const RevealItem = ({
    as = "div",
    children,
    className,
}: Props & { as?: ItemTag }) => {
    const Tag = ITEMS[as];
    return (
        <Tag className={className} variants={item}>
            {children}
        </Tag>
    );
};

// ช่วงสีในแถบสรุป: ยืดจากซ้ายไปขวาทีละสี เหมือนใบสมัครค่อย ๆ ไหลผ่านแต่ละขั้น
export const GrowSegment = ({
    index,
    grow,
    className,
}: {
    index: number;
    grow: number;
    className: string;
}) => (
    <motion.div
        className={className}
        style={{ flexGrow: grow, originX: 0 }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.7 + index * 0.1, duration: 0.5, ease: EASE }}
    />
);
