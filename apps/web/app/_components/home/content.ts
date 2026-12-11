import { Status } from "../../libs/types";

export type Lang = "th" | "en";

// ข้อความทั้งหมดของหน้าแรก แยกไทย/อังกฤษไว้ที่เดียว อยากเพิ่มภาษาก็เพิ่ม key ใหม่ได้เลย
export const CONTENT = {
    th: {
        nav: { features: "ฟีเจอร์", how: "วิธีใช้", faq: "คำถาม", login: "เข้าสู่ระบบ", language: "ภาษา" },
        hero: {
            title1: "ติดตามใบสมัครงาน",
            title2: "ทุกใบในที่เดียว",
            sub: "สำหรับคนหางานและเด็กจบใหม่ ไม่ต้องจำเองว่าสมัครที่ไหนไปแล้ว และแต่ละที่ไปถึงขั้นไหน",
            primary: "สร้างบัญชีฟรี",
            secondary: "เข้าสู่ระบบ",
            previewLabel: "ตัวอย่างหน้าจอ JobPilot: แถบสรุปตามขั้นและบอร์ดใบสมัคร",
        },
        status: {
            interested: "สนใจ",
            applied: "สมัครแล้ว",
            interview: "สัมภาษณ์",
            offer: "ได้ข้อเสนอ",
            rejected: "ไม่ผ่าน",
        } satisfies Record<Status, string>,
        problem: {
            title: "ฟังดูคุ้นไหม?",
            items: [
                "สมัครไป 20 ที่ จำไม่ได้แล้วว่าที่ไหนตอบกลับบ้าง",
                "บริษัทโทรมาเรียกสัมภาษณ์ แต่ลืมไปแล้วว่าสมัครตำแหน่งอะไร",
                "จดไว้ทั้งในโน้ต ในแชต ในอีเมล กระจายไปหมด",
            ],
            answer: "JobPilot เก็บทุกใบสมัครไว้ที่เดียว และบอกว่าแต่ละใบอยู่ขั้นไหน",
        },
        features: {
            title: "ทำอะไรได้บ้าง",
            items: [
                {
                    icon: "bar",
                    title: "เห็นภาพรวมในแถบเดียว",
                    text: "แถบสีบอกว่าใบสมัครของคุณอยู่ขั้นไหนบ้าง สนใจ สมัครแล้ว สัมภาษณ์ หรือได้ข้อเสนอ",
                },
                {
                    icon: "board",
                    title: "ลากเพื่อเปลี่ยนสถานะ",
                    text: "ได้นัดสัมภาษณ์? ลากการ์ดไปคอลัมน์ถัดไปบนบอร์ด ระบบบันทึกให้ทันที",
                },
                {
                    icon: "add",
                    title: "เพิ่มงานในไม่กี่วินาที",
                    text: "กรอกชื่อบริษัท ตำแหน่ง และลิงก์ประกาศงาน แล้วกลับมาเปิดอ่านได้ทุกเมื่อ",
                },
                {
                    icon: "lock",
                    title: "ข้อมูลเป็นของคุณคนเดียว",
                    text: "แต่ละบัญชีเห็นเฉพาะใบสมัครของตัวเอง และรหัสผ่านถูกเข้ารหัสก่อนเก็บ",
                },
            ],
        },
        steps: {
            title: "เริ่มใช้ใน 3 ขั้น",
            items: [
                { title: "เพิ่มงานที่สนใจ", text: "เจองานที่อยากสมัคร บันทึกไว้ก่อนพร้อมลิงก์ประกาศ" },
                { title: "ย้ายสถานะเมื่อมีความคืบหน้า", text: "ส่งใบสมัคร ได้นัดสัมภาษณ์ หรือได้ข้อเสนอ ก็ย้ายการ์ดตาม" },
                { title: "เห็นภาพรวมการหางาน", text: "รู้ทันทีว่ามีกี่ที่รอผล และควรตามงานไหนต่อ" },
            ],
        },
        faq: {
            title: "คำถามที่พบบ่อย",
            items: [
                { q: "ใช้ฟรีไหม?", a: "ใช่ สร้างบัญชีและใช้งานได้ฟรี" },
                {
                    q: "ข้อมูลของฉันปลอดภัยไหม ใครเห็นได้บ้าง?",
                    a: "เห็นได้เฉพาะคุณ แต่ละบัญชีเปิดดูใบสมัครของคนอื่นไม่ได้ รหัสผ่านถูกเข้ารหัสด้วย argon2 และการเข้าสู่ระบบใช้ cookie ที่ JavaScript ในหน้าเว็บอ่านไม่ได้",
                },
                { q: "ใช้บนมือถือได้ไหม?", a: "ได้ ทุกหน้ารองรับจอมือถือ บนบอร์ดให้แตะค้างที่การ์ดแล้วลาก" },
                {
                    q: "ต่างจากจดใน Excel ยังไง?",
                    a: "ใน Excel ต้องจัดตารางเองทุกอย่าง JobPilot ทำมาเพื่อติดตามใบสมัครโดยเฉพาะ เห็นสถานะเป็นสีและลากเปลี่ยนได้ทันที",
                },
            ],
        },
        cta: { title: "พร้อมจัดการการหางานของคุณหรือยัง?", button: "สร้างบัญชีฟรี" },
        footer: { tagline: "ติดตามใบสมัครงานทุกใบในที่เดียว", source: "ซอร์สโค้ดบน GitHub" },
    },
    en: {
        nav: { features: "Features", how: "How it works", faq: "FAQ", login: "Log in", language: "Language" },
        hero: {
            title1: "Track every job application",
            title2: "in one place",
            sub: "For job seekers and first jobbers. Stop trying to remember where you applied and how far each one has gone.",
            primary: "Create a free account",
            secondary: "Log in",
            previewLabel: "JobPilot preview: the stage summary bar and the applications board",
        },
        status: {
            interested: "Interested",
            applied: "Applied",
            interview: "Interview",
            offer: "Offer",
            rejected: "Rejected",
        } satisfies Record<Status, string>,
        problem: {
            title: "Sound familiar?",
            items: [
                "You applied to 20 places and can't remember which ones replied.",
                "A company calls to set up an interview and you've forgotten which role it was.",
                "Your notes are spread across a notes app, chats and emails.",
            ],
            answer: "JobPilot keeps every application in one place and shows the stage each one is at.",
        },
        features: {
            title: "What you can do",
            items: [
                {
                    icon: "bar",
                    title: "See everything in one bar",
                    text: "A colour bar shows where your applications stand: interested, applied, interview or offer.",
                },
                {
                    icon: "board",
                    title: "Drag to update",
                    text: "Got an interview? Drag the card to the next column on the board and it saves right away.",
                },
                {
                    icon: "add",
                    title: "Add a job in seconds",
                    text: "Enter the company, the role and the job post link, then open it again any time.",
                },
                {
                    icon: "lock",
                    title: "Your data stays yours",
                    text: "Each account sees only its own applications, and passwords are hashed before they're stored.",
                },
            ],
        },
        steps: {
            title: "Get started in 3 steps",
            items: [
                { title: "Add jobs you like", text: "Found a job you want? Save it with the link to the post." },
                { title: "Move it as things happen", text: "Sent the application, got an interview or an offer? Move the card." },
                { title: "See your whole job hunt", text: "Know how many are waiting on a reply and which ones to follow up." },
            ],
        },
        faq: {
            title: "Questions",
            items: [
                { q: "Is it free?", a: "Yes. Creating an account and using JobPilot is free." },
                {
                    q: "Is my data safe? Who can see it?",
                    a: "Only you. No account can open another account's applications. Passwords are hashed with argon2, and sign-in uses a cookie that JavaScript on the page can't read.",
                },
                { q: "Does it work on my phone?", a: "Yes. Every page works on phones. On the board, press and hold a card to drag it." },
                {
                    q: "How is it different from a spreadsheet?",
                    a: "In a spreadsheet you build and maintain everything yourself. JobPilot is made for tracking applications: stages are colour-coded and you drag to update them.",
                },
            ],
        },
        cta: { title: "Ready to organise your job hunt?", button: "Create a free account" },
        footer: { tagline: "Track every job application in one place", source: "Source code on GitHub" },
    },
} as const;

export type HomeContent = (typeof CONTENT)[Lang];
