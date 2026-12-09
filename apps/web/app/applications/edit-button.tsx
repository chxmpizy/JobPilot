"use client";

import axios from "axios";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Application, STATUSES } from "../libs/types";

const schema = z.object({
  company: z.string().trim().min(1, "กรอกชื่อบริษัท").max(200),
  position: z.string().trim().min(1, "กรอกตำแหน่ง").max(200),
  status: z.enum(STATUSES),
  applied_at: z.string(), // "" = ยังไม่ได้สมัคร
});
type FormValues = z.infer<typeof schema>;

const EditButton = ({ application }: { application: Application }) => {
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      company: application.company,
      position: application.position,
      status: application.status,
      applied_at: application.applied_at ?? "",
    },
  });

  const onSubmit = async (values: FormValues) => {
    try {
      await axios.put(`${process.env.NEXT_PUBLIC_API_URL}/applications/${application.id}`, {
        ...values,
        applied_at: values.applied_at || null,
        url: application.url, // PUT แทนที่ทั้งรายการ ต้องส่งค่าเดิมไปด้วย ไม่อย่างนั้นจะถูกล้าง
      });
      setIsEditing(false);
      router.refresh();
    } catch {
      setError("root", { message: "แก้ไขไม่สำเร็จ ลองอีกครั้ง" });
    }
  };

  const onCancel = () => {
    reset();
    setIsEditing(false);
  };

  if (!isEditing) {
    return (
      <button type="button" onClick={() => setIsEditing(true)} className="hover:underline">
        แก้ไข
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-2">
      <input {...register("company")} className="rounded border p-1" />
      {errors.company && <span className="text-red-600">{errors.company.message}</span>}
      <input {...register("position")} className="rounded border p-1" />
      {errors.position && <span className="text-red-600">{errors.position.message}</span>}
      <select {...register("status")} className="rounded border p-1">
        {STATUSES.map((status) => (
          <option key={status} value={status}>
            {status}
          </option>
        ))}
      </select>
      <input type="date" {...register("applied_at")} className="rounded border p-1" />
      {errors.root && <span className="text-red-600">{errors.root.message}</span>}
      <div className="flex gap-2">
        <button type="submit" disabled={isSubmitting} className="hover:underline disabled:opacity-50">
          {isSubmitting ? "กำลังบันทึก..." : "บันทึก"}
        </button>
        <button type="button" onClick={onCancel} className="hover:underline">
          ยกเลิก
        </button>
      </div>
    </form>
  );
};

export default EditButton;