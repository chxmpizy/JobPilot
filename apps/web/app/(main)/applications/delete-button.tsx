"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@repo/ui/components/button";
import { api } from "../../libs/api";

const DeleteButton = ({ id, company }: { id: number; company: string }) => {
    const router = useRouter();
    const [isDeleting, setIsDeleting] = useState(false);

    const onDelete = async () => {
        if (!window.confirm(`ลบใบสมัครของ ${company}? ลบแล้วกู้คืนไม่ได้`)) return;
        setIsDeleting(true);
        try {
            await api.delete(`/applications/${id}`);
            router.refresh();
        } catch {
            alert(`ลบใบสมัครของ ${company} ไม่สำเร็จ ลองอีกครั้ง`);
        } finally {
            setIsDeleting(false);
        }
    };

    return (
        <Button
            variant="ghost"
            size="sm"
            onClick={onDelete}
            disabled={isDeleting}
            className="text-destructive hover:bg-destructive/10 hover:text-destructive"
        >
            {isDeleting ? "กำลังลบ..." : "ลบ"}
        </Button>
    );
};

export default DeleteButton;
