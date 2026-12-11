import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AuthForm from "../_components/auth-form";
import { getOptionalMe } from "../libs/server-api";

export const metadata: Metadata = { title: "สร้างบัญชี" };

const RegisterPage = async () => {
    // login อยู่แล้วไม่ต้องเห็นฟอร์มนี้อีก
    if (await getOptionalMe()) redirect("/applications");
    return <AuthForm mode="register" />;
};

export default RegisterPage;
