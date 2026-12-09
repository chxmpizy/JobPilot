"use client";

import { useEffect } from "react";

export default function Error({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="p-8">
      <h2 className="mb-2 text-xl font-bold">โหลดใบสมัครไม่สำเร็จ</h2>
      <p className="mb-4 text-gray-600">เช็กว่า API เปิดอยู่ แล้วลองใหม่อีกครั้ง</p>
      <button type="button" onClick={() => retry()} className="rounded border px-4 py-2">
        ลองใหม่
      </button>
    </div>
  );
}