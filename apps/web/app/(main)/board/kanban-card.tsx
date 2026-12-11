"use client";

import { useDraggable } from "@dnd-kit/core";
import { formatApplied } from "../../libs/format";
import { STATUS_STYLE } from "../../libs/status";
import { Application } from "../../libs/types";

const KanbanCard = ({ application }: { application: Application }) => {
    const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
        id: application.id,
    });

    return (
        <article
            ref={setNodeRef}
            {...listeners}
            {...attributes}
            aria-roledescription="การ์ดที่ลากได้"
            style={{ transform: transform ? `translate(${transform.x}px, ${transform.y}px)` : undefined }}
            className={`relative cursor-grab touch-manipulation rounded-lg border border-l-4 bg-secondary px-3 py-2.5 outline-none focus-visible:ring-3 focus-visible:ring-ring/40 ${
                STATUS_STYLE[application.status].edge
            } ${isDragging ? "z-10 cursor-grabbing shadow-lg shadow-black/40" : "hover:border-input"}`}
        >
            <p className="font-semibold leading-snug">{application.company}</p>
            <p className="text-sm text-muted-foreground">{application.position}</p>
            <p className="mt-1 text-xs text-muted-foreground">{formatApplied(application.applied_at)}</p>
        </article>
    );
};

export default KanbanCard;
