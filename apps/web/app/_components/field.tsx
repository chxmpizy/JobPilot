import { ReactNode } from "react";

// class กลางของช่องกรอก ใช้กับ input และ select ทุกตัว หน้าตาจะได้เหมือนกันทั้งแอป
export const inputClass =
    "h-10 w-full rounded-md border border-input bg-secondary px-3 text-base outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 placeholder:text-muted-foreground/70 focus-visible:ring-ring/25 aria-invalid:border-destructive sm:text-sm";

type FieldProps = {
    label: string;
    error?: string;
    hint?: string;
    children: ReactNode;
};

// ป้ายชื่อ + ช่องกรอก + ข้อความ error (หรือคำแนะนำเมื่อยังไม่มี error)
const Field = ({ label, error, hint, children }: FieldProps) => (
    <label className="grid content-start gap-1.5 text-sm">
        <span className="font-medium">{label}</span>
        {children}
        {error ? (
            <span className="text-destructive">{error}</span>
        ) : (
            hint && <span className="text-muted-foreground">{hint}</span>
        )}
    </label>
);

export default Field;
