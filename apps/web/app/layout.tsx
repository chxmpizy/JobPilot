import type { Metadata } from "next";
import { IBM_Plex_Sans_Thai } from "next/font/google";
import { cn } from "@repo/ui/lib/utils";
import "./globals.css";

// ฟอนต์เดียวที่มีทั้งตัวไทยและอังกฤษ ตัวอักษรสองภาษาจึงเข้ากัน
const plexThai = IBM_Plex_Sans_Thai({
    subsets: ["thai", "latin"],
    weight: ["400", "500", "600", "700"],
    variable: "--font-sans",
    display: "swap",
});

export const metadata: Metadata = {
    title: { default: "JobPilot", template: "%s | JobPilot" },
    description: "ติดตามใบสมัครงานทุกใบในที่เดียว",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="th" className={cn("font-sans antialiased", plexThai.variable)}>
            <body>{children}</body>
        </html>
    );
}
