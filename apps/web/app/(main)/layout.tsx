import Logo from "../_components/logo";
import LogoutButton from "../_components/logout-button";
import MainNav from "../_components/main-nav";
import { getMe } from "../libs/server-api";

// โครงร่วมของหน้าที่ต้อง login: แถบด้านบน + เนื้อหา
// (main) ในวงเล็บคือ route group: จัดกลุ่มไฟล์ได้โดยไม่เพิ่มคำว่า main ใน URL
const MainLayout = async ({ children }: { children: React.ReactNode }) => {
    const me = await getMe();

    return (
        <div className="min-h-svh">
            <header className="sticky top-0 z-20 border-b bg-background/85 backdrop-blur">
                {/* มือถือ: เมนูขึ้นบรรทัดที่สอง / จอใหญ่: โลโก้ซ้าย เมนูกลาง ผู้ใช้ขวา */}
                <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 px-4 py-3 md:grid-cols-[1fr_auto_1fr]">
                    <Logo href="/applications" />
                    <div className="col-span-2 row-start-2 md:col-span-1 md:row-start-1 md:col-start-2">
                        <MainNav />
                    </div>
                    <div className="col-start-2 row-start-1 flex items-center justify-end gap-3 md:col-start-3">
                        <span className="hidden text-sm text-muted-foreground sm:inline">{me.name}</span>
                        <LogoutButton />
                    </div>
                </div>
            </header>
            <main className="mx-auto max-w-6xl px-4 py-10">{children}</main>
        </div>
    );
};

export default MainLayout;
