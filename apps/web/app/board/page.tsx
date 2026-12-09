import axios from "axios";
import { connection } from "next/server";
import { Application } from "../libs/types";
import KanbanBoard from "./kanban-board";

const getApplications = async (): Promise<Application[]> => {
  await connection();
  const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/applications`);
  return res.data;
};

const BoardPage = async () => {
  const applications = await getApplications();
  return (
    <div className="p-8">
      <h1 className="mb-6 text-2xl font-bold">บอร์ดใบสมัคร</h1>
      <KanbanBoard initialApplications={applications} />
    </div>
  );
};

export default BoardPage;