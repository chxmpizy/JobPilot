"use client";

import axios from "axios";
import { useState } from "react";
import { DndContext, DragEndEvent } from "@dnd-kit/core";
import { Application, Status, STATUSES } from "../libs/types";
import KanbanColumn from "./kanban-column";

const KanbanBoard = ({ initialApplications }: { initialApplications: Application[] }) => {
  const [applications, setApplications] = useState(initialApplications);

  const onDragEnd = async ({ active, over }: DragEndEvent) => {
    if (!over) return; // ปล่อยนอกคอลัมน์

    const application = applications.find((item) => item.id === active.id);
    const newStatus = over.id as Status;
    if (!application || application.status === newStatus) return;

    const previous = applications;
    // ย้ายการ์ดบนจอทันที ไม่ต้องรอ API (optimistic update)
    setApplications((items) =>
      items.map((item) => (item.id === application.id ? { ...item, status: newStatus } : item)),
    );

    try {
      // PUT แทนที่ทั้งรายการ จึงต้องส่งทุกช่องไปพร้อมสถานะใหม่
      await axios.put(`${process.env.NEXT_PUBLIC_API_URL}/applications/${application.id}`, {
        company: application.company,
        position: application.position,
        url: application.url,
        applied_at: application.applied_at,
        status: newStatus,
      });
    } catch {
      setApplications(previous); // บันทึกไม่สำเร็จ ย้ายการ์ดกลับที่เดิม
      alert("ย้ายสถานะไม่สำเร็จ ลองอีกครั้ง");
    }
  };

  return (
    <DndContext id="applications-board" onDragEnd={onDragEnd}>
      <div className="grid grid-cols-5 gap-4">
        {STATUSES.map((status) => (
          <KanbanColumn
            key={status}
            status={status}
            applications={applications.filter((item) => item.status === status)}
          />
        ))}
      </div>
    </DndContext>
  );
};

export default KanbanBoard;