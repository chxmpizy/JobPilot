import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AuthForm from "../_components/auth-form";
import { getOptionalMe } from "../libs/server-api";

export const metadata: Metadata = { title: "เข้าสู่ระบบ" };

const LoginPage = async () => {
    // login อยู่แล้วไม่ต้องเห็นฟอร์มนี้อีก
    if (await getOptionalMe()) redirect("/applications");
    return <AuthForm mode="login" />;
};

export default LoginPage;
