"use client";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface DeleteProps {
    id: number;
    company: string;
}

const deletebutton = ({ id, company }: DeleteProps) => {
    const route = useRouter();
    const [isDeleting, setIsDeleting] = useState(false);

    const onDelete = async () => {
        if (!window.confirm(`ลบใบสมัคร ${company} ใช่ไหม?`)) return;
        setIsDeleting(true);
        try {
            await axios.delete(
                `${process.env.NEXT_PUBLIC_API_URL}/applications/${id}`,
            );
            route.refresh();
        } catch {
            alert("ลบไม่สำเร็จ ลองอีกครั้ง");
        } finally {
            setIsDeleting(false);
        }
    };

    return <div>
        <button
      type="button"
      onClick={onDelete}
      disabled={isDeleting}
      className="text-red-600 hover:underline disabled:opacity-50"
    >
      {isDeleting ? "กำลังลบ..." : "ลบ"}
    </button>
    </div>;
};

export default deletebutton;
