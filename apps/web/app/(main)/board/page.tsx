import type { Metadata } from "next";
import { getApplications } from "../../libs/server-api";
import KanbanBoard from "./kanban-board";

export const metadata: Metadata = { title: "บอร์ด" };

const BoardPage = async () => {
    const applications = await getApplications();

    return (
        <div className="grid gap-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">บอร์ด</h1>
                <p className="text-sm text-muted-foreground">ลากการ์ดไปคอลัมน์อื่นเพื่อเปลี่ยนสถานะ</p>
            </div>
            <KanbanBoard initialApplications={applications} />
        </div>
    );
};

export default BoardPage;
