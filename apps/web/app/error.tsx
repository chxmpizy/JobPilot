"use client";

import { useEffect } from "react";
import { Button } from "@repo/ui/components/button";

export default function Error({
    error,
    retry,
}: {
    error: Error & { digest?: string };
    retry: () => void;
}) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <main className="mx-auto grid min-h-svh max-w-md content-center gap-3 px-4">
            <h1 className="text-xl font-semibold">โหลดข้อมูลไม่สำเร็จ</h1>
            <p className="text-muted-foreground">
                เชื่อมต่อ API ไม่ได้ เช็กว่า API เปิดอยู่ที่พอร์ต 8000 แล้วลองใหม่
            </p>
            <Button variant="outline" className="h-10 justify-self-start px-4" onClick={() => retry()}>
                ลองใหม่
            </Button>
        </main>
    );
}
