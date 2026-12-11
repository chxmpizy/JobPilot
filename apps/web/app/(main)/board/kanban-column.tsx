"use client";

import { useDroppable } from "@dnd-kit/core";
import { STATUS_STYLE } from "../../libs/status";
import { Application, Status } from "../../libs/types";
import KanbanCard from "./kanban-card";

const KanbanColumn = ({ status, applications }: { status: Status; applications: Application[] }) => {
    const { setNodeRef, isOver } = useDroppable({ id: status });

    return (
        <section
            ref={setNodeRef}
            aria-label={STATUS_STYLE[status].label}
            className={`flex min-h-96 w-64 shrink-0 snap-start flex-col gap-3 rounded-xl border p-3 transition-colors md:w-auto ${
                isOver ? "border-ring bg-primary/10 ring-2 ring-ring" : "bg-card"
            }`}
        >
            <h2 className="flex items-center gap-2 text-sm font-semibold">
                <span aria-hidden className={`size-2.5 rounded-full ${STATUS_STYLE[status].dot}`} />
                {STATUS_STYLE[status].label}
                <span className="ml-auto font-normal text-muted-foreground tabular-nums">{applications.length}</span>
            </h2>
            {applications.length === 0 ? (
                <p className="rounded-md border border-dashed border-input p-4 text-center text-sm text-muted-foreground">
                    ลากการ์ดมาวางที่นี่
                </p>
            ) : (
                <div className="grid gap-2">
                    {applications.map((application) => (
                        <KanbanCard key={application.id} application={application} />
                    ))}
                </div>
            )}
        </section>
    );
};

export default KanbanColumn;
