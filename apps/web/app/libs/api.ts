import axios from "axios";

// ใช้ใน Client Component: withCredentials ทำให้เบราว์เซอร์แนบ cookie access_token ไปกับทุก request
export const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
    withCredentials: true,
});

// ข้อความ error ที่ API ส่งมา (เช่น "อีเมลนี้มีผู้ใช้แล้ว") ถ้าไม่มีใช้ข้อความสำรอง
export const errorMessage = (error: unknown, fallback: string) => {
    const detail = axios.isAxiosError(error) ? error.response?.data?.detail : undefined;
    return typeof detail === "string" ? detail : fallback;
};
