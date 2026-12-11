"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@repo/ui/components/button";
import { api, errorMessage } from "../libs/api";
import Field, { inputClass } from "./field";
import Logo from "./logo";

const schema = z.object({
    name: z.string().trim(),
    email: z.email("อีเมลไม่ถูกต้อง เช่น name@example.com"),
    password: z.string().min(8, "รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร"),
});

type FormValue = z.infer<typeof schema>;
type Mode = "login" | "register";

const TEXT = {
    login: { title: "เข้าสู่ระบบ", submit: "เข้าสู่ระบบ", submitting: "กำลังเข้าสู่ระบบ..." },
    register: { title: "สร้างบัญชี", submit: "สร้างบัญชี", submitting: "กำลังสร้างบัญชี..." },
};

const AuthForm = ({ mode }: { mode: Mode }) => {
    const router = useRouter();
    const {
        register,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting },
    } = useForm<FormValue>({
        resolver: zodResolver(schema),
        defaultValues: { name: "", email: "", password: "" },
    });

    const onSubmit = async (values: FormValue) => {
        if (mode === "register" && !values.name) {
            setError("name", { message: "กรอกชื่อที่ให้แสดงในแอป" });
            return;
        }
        try {
            if (mode === "register") await api.post("/auth/register", values);
            // สมัครเสร็จแล้ว login ต่อเลย ไม่ต้องกรอกซ้ำ
            await api.post("/auth/login", { email: values.email, password: values.password });
            router.push("/applications");
            router.refresh();
        } catch (error) {
            setError("root", { message: errorMessage(error, "เชื่อมต่อเซิร์ฟเวอร์ไม่ได้ ลองอีกครั้ง") });
        }
    };

    return (
        <main className="mx-auto grid min-h-svh w-full max-w-2xl content-center justify-items-center gap-10 px-4 py-12">
            <div className="grid justify-items-center gap-5 text-center">
                <Logo />
                <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
                    <span className="bg-linear-to-r from-primary to-[#8ea4ff] bg-clip-text text-transparent">
                        ติดตามใบสมัครงาน
                    </span>
                    <br />
                    ทุกใบในที่เดียว
                </h1>
                <p className="max-w-md text-muted-foreground">
                    บันทึกงานที่สนใจ ดูว่าแต่ละใบถึงขั้นไหน และย้ายสถานะได้ในไม่กี่คลิก
                </p>
            </div>

            <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="grid w-full max-w-sm gap-4 rounded-xl border bg-card p-6 text-left"
            >
                <h2 className="text-lg font-semibold">{TEXT[mode].title}</h2>

                {mode === "register" && (
                    <Field label="ชื่อ" error={errors.name?.message}>
                        <input
                            {...register("name")}
                            autoComplete="name"
                            aria-invalid={!!errors.name}
                            className={inputClass}
                        />
                    </Field>
                )}
                <Field label="อีเมล" error={errors.email?.message}>
                    <input
                        type="email"
                        {...register("email")}
                        autoComplete="email"
                        aria-invalid={!!errors.email}
                        className={inputClass}
                    />
                </Field>
                <Field
                    label="รหัสผ่าน"
                    error={errors.password?.message}
                    hint={mode === "register" ? "อย่างน้อย 8 ตัวอักษร" : undefined}
                >
                    <input
                        type="password"
                        {...register("password")}
                        autoComplete={mode === "register" ? "new-password" : "current-password"}
                        aria-invalid={!!errors.password}
                        className={inputClass}
                    />
                </Field>

                {errors.root && (
                    <p role="alert" className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
                        {errors.root.message}
                    </p>
                )}
                <Button type="submit" size="lg" disabled={isSubmitting} className="h-10">
                    {isSubmitting ? TEXT[mode].submitting : TEXT[mode].submit}
                </Button>
            </form>

            <p className="text-sm text-muted-foreground">
                {mode === "login" ? "ยังไม่มีบัญชี? " : "มีบัญชีแล้ว? "}
                <Link
                    href={mode === "login" ? "/register" : "/login"}
                    className="font-medium text-primary underline-offset-4 hover:underline"
                >
                    {mode === "login" ? "สร้างบัญชี" : "เข้าสู่ระบบ"}
                </Link>
            </p>
        </main>
    );
};

export default AuthForm;
