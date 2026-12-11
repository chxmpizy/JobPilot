"use client";

import { useRouter } from "next/navigation";
import { Button } from "@repo/ui/components/button";
import { api } from "../libs/api";

const LogoutButton = () => {
    const router = useRouter();

    const onLogout = async () => {
        await api.post("/auth/logout"); // API สั่งลบ cookie เพราะ JavaScript แตะ cookie httpOnly ไม่ได้
        router.push("/login");
        router.refresh();
    };

    return (
        <Button
            variant="outline"
            size="sm"
            onClick={onLogout}
            className="h-8 border-primary/70 bg-transparent px-3 hover:border-primary hover:bg-primary/15"
        >
            ออกจากระบบ
        </Button>
    );
};

export default LogoutButton;
