"use client";

import { useState } from "react";
import {
    DndContext,
    DragEndEvent,
    KeyboardSensor,
    MouseSensor,
    TouchSensor,
    useSensor,
    useSensors,
} from "@dnd-kit/core";
import { api } from "../../libs/api";
import { STATUS_STYLE } from "../../libs/status";
import { Application, Status, STATUSES } from "../../libs/types";
import KanbanColumn from "./kanban-column";

const nameOf = (applications: Application[], id: string | number) =>
    applications.find((item) => item.id === id)?.company ?? "การ์ด";

const KanbanBoard = ({ initialApplications }: { initialApplications: Application[] }) => {
    const [applications, setApplications] = useState(initialApplications);
    const [message, setMessage] = useState<string | null>(null);

    const sensors = useSensors(
        useSensor(MouseSensor, { activationConstraint: { distance: 5 } }), // ขยับ 5px ก่อนถึงนับว่าลาก
        useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 6 } }), // มือถือ: แตะค้างเพื่อลาก ปัดเพื่อเลื่อนจอ
        useSensor(KeyboardSensor), // Tab ไปที่การ์ด กด Space แล้วใช้ลูกศร
    );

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
        setMessage(null);

        try {
            // PUT แทนที่ทั้งรายการ จึงต้องส่งทุกช่องไปพร้อมสถานะใหม่
            await api.put(`/applications/${application.id}`, {
                company: application.company,
                position: application.position,
                url: application.url,
                applied_at: application.applied_at,
                status: newStatus,
            });
        } catch {
            setApplications(previous); // บันทึกไม่สำเร็จ ย้ายการ์ดกลับที่เดิม
            setMessage(`ย้าย ${application.company} ไม่สำเร็จ การ์ดกลับไปที่เดิมแล้ว ลองอีกครั้ง`);
        }
    };

    return (
        <DndContext
            id="applications-board"
            sensors={sensors}
            onDragEnd={onDragEnd}
            accessibility={{
                screenReaderInstructions: {
                    draggable: "กด Space เพื่อหยิบการ์ด ใช้ปุ่มลูกศรเพื่อย้าย กด Space อีกครั้งเพื่อวาง หรือ Escape เพื่อยกเลิก",
                },
                announcements: {
                    onDragStart: ({ active }) => `หยิบ ${nameOf(applications, active.id)}`,
                    onDragOver: ({ active, over }) =>
                        over ? `${nameOf(applications, active.id)} อยู่เหนือคอลัมน์ ${STATUS_STYLE[over.id as Status].label}` : undefined,
                    onDragEnd: ({ active, over }) =>
                        over
                            ? `วาง ${nameOf(applications, active.id)} ในคอลัมน์ ${STATUS_STYLE[over.id as Status].label}`
                            : `วาง ${nameOf(applications, active.id)} นอกคอลัมน์ สถานะไม่เปลี่ยน`,
                    onDragCancel: ({ active }) => `ยกเลิกการย้าย ${nameOf(applications, active.id)}`,
                },
            }}
        >
            {message && (
                <p role="alert" className="mb-4 rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
                    {message}
                </p>
            )}
            {/* มือถือ: คอลัมน์เรียงแนวนอนแล้วปัดดู / จอใหญ่: 5 คอลัมน์เต็มความกว้าง */}
            <div className="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-5 md:overflow-visible md:px-0">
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
