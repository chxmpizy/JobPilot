"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@repo/ui/components/button";
import Field, { inputClass } from "../../_components/field";
import { api, errorMessage } from "../../libs/api";
import { STATUS_STYLE } from "../../libs/status";
import { Application, STATUSES } from "../../libs/types";

const schema = z.object({
    company: z.string().trim().min(1, "กรอกชื่อบริษัท").max(200),
    position: z.string().trim().min(1, "กรอกตำแหน่งงาน").max(200),
    status: z.enum(STATUSES),
    applied_at: z.string(), // "" = ยังไม่ได้สมัคร
    url: z
        .string()
        .trim()
        .max(2000)
        .refine((value) => value === "" || /^https?:\/\/\S+$/i.test(value), "ลิงก์ต้องขึ้นต้นด้วย http:// หรือ https://"),
});

type FormValues = z.infer<typeof schema>;

const EditForm = ({ application, onDone }: { application: Application; onDone: () => void }) => {
    const router = useRouter();
    const {
        register,
        handleSubmit,
        setError,
        setFocus,
        formState: { errors, isSubmitting },
    } = useForm<FormValues>({
        resolver: zodResolver(schema),
        defaultValues: {
            company: application.company,
            position: application.position,
            status: application.status,
            applied_at: application.applied_at ?? "",
            url: application.url ?? "",
        },
    });

    useEffect(() => setFocus("company"), [setFocus]);

    const onSubmit = async (values: FormValues) => {
        try {
            // PUT แทนที่ทั้งรายการ จึงส่งครบทุกช่อง ช่องว่างส่งเป็น null
            await api.put(`/applications/${application.id}`, {
                ...values,
                applied_at: values.applied_at || null,
                url: values.url || null,
            });
            onDone();
            router.refresh();
        } catch (error) {
            setError("root", { message: errorMessage(error, "บันทึกไม่สำเร็จ ลองอีกครั้ง") });
        }
    };

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            onKeyDown={(event) => event.key === "Escape" && onDone()}
            noValidate
            className="grid gap-4 p-4"
        >
            <div className="grid gap-4 md:grid-cols-2">
                <Field label="บริษัท" error={errors.company?.message}>
                    <input {...register("company")} aria-invalid={!!errors.company} className={inputClass} />
                </Field>
                <Field label="ตำแหน่ง" error={errors.position?.message}>
                    <input {...register("position")} aria-invalid={!!errors.position} className={inputClass} />
                </Field>
                <Field label="สถานะ">
                    <select {...register("status")} className={inputClass}>
                        {STATUSES.map((status) => (
                            <option key={status} value={status}>
                                {STATUS_STYLE[status].label}
                            </option>
                        ))}
                    </select>
                </Field>
                <Field label="วันที่สมัคร" hint="เว้นว่างถ้ายังไม่ได้สมัคร">
                    <input type="date" {...register("applied_at")} className={inputClass} />
                </Field>
                <div className="md:col-span-2">
                    <Field label="ลิงก์ประกาศงาน" error={errors.url?.message}>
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
            <div className="flex gap-2">
                <Button type="submit" size="lg" className="h-10 px-4" disabled={isSubmitting}>
                    {isSubmitting ? "กำลังบันทึก..." : "บันทึก"}
                </Button>
                <Button type="button" variant="ghost" size="lg" className="h-10 px-4" onClick={onDone}>
                    ยกเลิก
                </Button>
            </div>
        </form>
    );
};

export default EditForm;
