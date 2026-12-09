import React from "react";
import axios from "axios";
import { connection } from "next/server";
import { Application } from "../libs/types";
import ApplicationForm from "./application-form";
import DeleteButton from "./delete-button";
import EditButton from "./edit-button";

const getApplications = async (): Promise<Application[]> => {
    await connection();
    const res = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/applications`,
    );
    return res.data;
};

const page = async () => {
    const applications = await getApplications();
    return (
        <div>
            <h1 className="mb-6 text-2xl font-bold">ใบสมัครงาน</h1>
            <ApplicationForm />
            {applications.length === 0 ? (
                <p className="text-gray-500">
                    ยังไม่มีใบสมัคร เพิ่มใบแรกจากฟอร์มด้านบนได้เลย
                </p>
            ) : (
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b">
                            <th className="p-2">บริษัท</th>
                            <th className="p-2">ตำแหน่ง</th>
                            <th className="p-2">สถานะ</th>
                            <th className="p-2">วันที่สมัคร</th>
                            <th className="p-2"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {applications.map((application) => (
                            <tr key={application.id} className="border-b">
                                <td className="p-2">{application.company}</td>
                                <td className="p-2">{application.position}</td>
                                <td className="p-2">{application.status}</td>
                                <td className="p-2">
                                    {application.applied_at ?? "-"}
                                </td>
                                <td className="p-2">
                                    <DeleteButton
                                        id={application.id}
                                        company={application.company}
                                    />
                                    <EditButton application={application} />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default page;
