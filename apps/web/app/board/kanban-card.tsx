"use client";

import { useDraggable } from "@dnd-kit/core";
import { Application } from "../libs/types";

const KanbanCard = ({ application }: { application: Application }) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: application.id,
  });

  return (
    <article
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      style={{ transform: transform ? `translate(${transform.x}px, ${transform.y}px)` : undefined }}
      className={`cursor-grab rounded border bg-white p-3 shadow-sm ${isDragging ? "z-10 opacity-75" : ""}`}
    >
      <p className="font-semibold">{application.company}</p>
      <p className="text-sm text-gray-600">{application.position}</p>
      {application.applied_at && <p className="text-xs text-gray-500">{application.applied_at}</p>}
    </article>
  );
};

export default KanbanCard;