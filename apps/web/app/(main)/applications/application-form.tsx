"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@repo/ui/components/button";
import Field, { inputClass } from "../../_components/field";
import { api, errorMessage } from "../../libs/api";

const schema = z.object({
    company: z.string().trim().min(1, "กรอกชื่อบริษัท").max(200),
    position: z.string().trim().min(1, "กรอกตำแหน่งงาน").max(200),
    url: z
        .string()
        .trim()
        .max(2000)
        .refine((value) => value === "" || /^https?:\/\/\S+$/i.test(value), "ลิงก์ต้องขึ้นต้นด้วย http:// หรือ https://"),
});

type FormValue = z.infer<typeof schema>;

// ปุ่ม "เพิ่มใบสมัคร" ที่เปิดเป็นฟอร์มเต็มความกว้างใต้หัวข้อ
const ApplicationForm = () => {
    const router = useRouter();
    const [isOpen, setIsOpen] = useState(false);
    const [added, setAdded] = useState<string | null>(null);
    const {
        register,
        handleSubmit,
        reset,
        setError,
        setFocus,
        formState: { errors, isSubmitting },
    } = useForm<FormValue>({
        resolver: zodResolver(schema),
        defaultValues: { company: "", position: "", url: "" },
    });

    useEffect(() => {
        if (isOpen) setFocus("company"); // เปิดฟอร์มแล้วพิมพ์ได้เลย
    }, [isOpen, setFocus]);

    const close = () => {
        reset();
        setAdded(null);
        setIsOpen(false);
    };

    const onSubmit = async (values: FormValue) => {
        try {
            await api.post("/applications", { ...values, url: values.url || null });
            setAdded(values.company);
            reset(); // ฟอร์มยังเปิดอยู่ เพิ่มใบต่อไปได้ทันที
            setTimeout(() => setFocus("company")); // รอให้ฟอร์มส่งเสร็จก่อน แล้วค่อยย้าย focus
            router.refresh();
        } catch (error) {
            setError("root", { message: errorMessage(error, "เพิ่มใบสมัครไม่สำเร็จ ลองอีกครั้ง") });
        }
    };

    if (!isOpen) {
        return (
            <Button size="lg" className="h-10 px-4" onClick={() => setIsOpen(true)}>
                เพิ่มใบสมัคร
            </Button>
        );
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="grid basis-full gap-4 rounded-xl border bg-card p-6"
        >
            <h2 className="font-semibold">เพิ่มใบสมัคร</h2>
            <div className="grid gap-4 md:grid-cols-2">
                <Field label="บริษัท" error={errors.company?.message}>
                    <input {...register("company")} aria-invalid={!!errors.company} className={inputClass} />
                </Field>
                <Field label="ตำแหน่ง" error={errors.position?.message}>
                    <input {...register("position")} aria-invalid={!!errors.position} className={inputClass} />
                </Field>
                <div className="md:col-span-2">
                    <Field label="ลิงก์ประกาศงาน" error={errors.url?.message} hint="ไม่ใส่ก็ได้">
                        <input
                            type="url"
                            {...register("url")}
                            placeholder="https://"
                            aria-invalid={!!errors.url}
                            className={inputClass}
                        />
                    </Field>
                </div>
            </div>

            {errors.root && (
                <p role="alert" className="text-sm text-destructive">
                    {errors.root.message}
                </p>
            )}
            {added && !errors.root && (
                <p role="status" className="text-sm text-muted-foreground">
                    เพิ่ม {added} แล้ว เพิ่มใบต่อไปได้เลย
                </p>
            )}
            <div className="flex gap-2">
                <Button type="submit" size="lg" className="h-10 px-4" disabled={isSubmitting}>
                    {isSubmitting ? "กำลังเพิ่ม..." : "เพิ่มใบสมัคร"}
                </Button>
                <Button type="button" variant="ghost" size="lg" className="h-10 px-4" onClick={close}>
                    {added ? "เสร็จแล้ว" : "ยกเลิก"}
                </Button>
            </div>
        </form>
    );
};

export default ApplicationForm;
