import axios from "axios";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Application, User } from "./types";

// ใช้ใน Server Component: ตอนนี้ Next.js เป็นคนเรียก API ไม่ใช่เบราว์เซอร์ จึงต้องส่ง cookie ต่อเอง
const serverGet = async <T>(path: string) => {
    const token = (await cookies()).get("access_token")?.value;
    return axios.get<T>(`${process.env.NEXT_PUBLIC_API_URL}${path}`, {
        headers: token ? { Cookie: `access_token=${token}` } : {},
        validateStatus: (status) => status === 401 || (status >= 200 && status < 300),
    });
};

// ต้อง login: ถ้ายังไม่ login หรือ token หมดอายุ ส่งไปหน้า login
// (redirect ทำงานด้วยการ throw จึงห้ามอยู่ใน try ตาม docs ของ Next.js)
const requireLogin = async <T>(path: string): Promise<T> => {
    const res = await serverGet<T>(path);
    if (res.status === 401) redirect("/login");
    return res.data;
};

export const getMe = () => requireLogin<User>("/auth/me");
export const getApplications = () => requireLogin<Application[]>("/applications");

// ใช้ในหน้า login: คืน null ถ้ายังไม่ login
export const getOptionalMe = async (): Promise<User | null> => {
    const res = await serverGet<User>("/auth/me");
    return res.status === 401 ? null : res.data;
};
