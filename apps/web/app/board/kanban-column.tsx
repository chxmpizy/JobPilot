"use client";

import { useDroppable } from "@dnd-kit/core";
import { Application, Status } from "../libs/types";
import KanbanCard from "./kanban-card";

const KanbanColumn = ({ status, applications }: { status: Status; applications: Application[] }) => {
  const { setNodeRef, isOver } = useDroppable({ id: status });

  return (
    <section
      ref={setNodeRef}
      className={`min-h-96 rounded-lg p-3 ${isOver ? "bg-blue-100" : "bg-gray-100"}`}
    >
      <h2 className="mb-3 font-bold">
        {status} ({applications.length})
      </h2>
      <div className="grid gap-2">
        {applications.map((application) => (
          <KanbanCard key={application.id} application={application} />
        ))}
      </div>
    </section>
  );
};

export default KanbanColumn;