"use client";

import axios from "axios";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@repo/ui/components/button";

const schema = z.object({
  company: z.string().trim().min(2, "Write A Company"),
  position: z.string().trim().min(2, "Write A Position"),
});

type FormValue = z.infer<typeof schema>;

const ApplicationForm = () => {
  const route = useRouter();
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormValue>({
    resolver: zodResolver(schema),
    defaultValues: { company: "", position: "" },
  });
  const onSubmit = async (values: FormValue) => {
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/applications`,
        values,
      );
      reset();
      route.refresh();
    } catch (error) {
      setError("root", { message: "Failed , Try Again" });
    }
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mb-8 grid gap-3">
      <label className="grid gap-1">
        บริษัท
        <input {...register("company")} className="rounded border p-2" />
        {errors.company && (
          <span className="text-red-600">{errors.company.message}</span>
        )}
      </label>
      <label className="grid gap-1">
        ตำแหน่ง
        <input {...register("position")} className="rounded border p-2" />
        {errors.position && (
          <span className="text-red-600">{errors.position.message}</span>
        )}
      </label>
      {errors.root && <p className="text-red-600">{errors.root.message}</p>}
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "กำลังบันทึก..." : "เพิ่มใบสมัคร"}
      </Button>
    </form>
  );
};

export default ApplicationForm;
