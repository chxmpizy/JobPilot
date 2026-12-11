"use client";

import { useState } from "react";
import { Button } from "@repo/ui/components/button";
import StatusBadge from "../../_components/status-badge";
import { formatApplied, formatFullDate, safeUrl } from "../../libs/format";
import { STATUS_STYLE } from "../../libs/status";
import { Application } from "../../libs/types";
import DeleteButton from "./delete-button";
import EditForm from "./edit-form";

// ใบสมัคร 1 ใบเป็นแถบหนึ่งแถบ ขอบซ้ายสีตามสถานะ กด "แก้ไข" แล้วแถบกลายเป็นฟอร์ม
const ApplicationRow = ({ application }: { application: Application }) => {
    const [isEditing, setIsEditing] = useState(false);
    const url = safeUrl(application.url);

    return (
        <li
            className={`rounded-lg border border-l-4 bg-card transition-colors hover:bg-[#191c24] ${STATUS_STYLE[application.status].edge}`}
        >
            {isEditing ? (
                <EditForm application={application} onDone={() => setIsEditing(false)} />
            ) : (
                <div className="grid items-center gap-x-6 gap-y-2 px-5 py-4 md:grid-cols-[minmax(0,1fr)_8rem_10rem_auto]">
                    <div className="min-w-0">
                        <p className="truncate font-semibold">
                            {url ? (
                                <a href={url} target="_blank" rel="noreferrer" className="underline-offset-4 hover:underline">
                                    {application.company}
                                </a>
                            ) : (
                                application.company
                            )}
                        </p>
                        <p className="truncate text-sm text-muted-foreground">{application.position}</p>
                    </div>
                    {/* มือถือ: สถานะกับวันที่อยู่บรรทัดเดียวกัน / จอใหญ่: md:contents ทำให้แยกเป็นคอลัมน์ของ grid */}
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 md:contents">
                        <StatusBadge status={application.status} />
                        <p
                            className="text-sm text-muted-foreground"
                            title={application.applied_at ? formatFullDate(application.applied_at) : undefined}
                        >
                            {formatApplied(application.applied_at)}
                        </p>
                    </div>
                    <div className="-ml-2.5 flex gap-1 md:ml-0 md:justify-end">
                        <Button variant="ghost" size="sm" onClick={() => setIsEditing(true)}>
                            แก้ไข
                        </Button>
                        <DeleteButton id={application.id} company={application.company} />
                    </div>
                </div>
            )}
        </li>
    );
};

export default ApplicationRow;
