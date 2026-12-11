import type { Metadata } from "next";
import { getApplications } from "../../libs/server-api";
import ApplicationForm from "./application-form";
import ApplicationRow from "./application-row";
import PipelineSummary from "./pipeline-summary";

export const metadata: Metadata = { title: "ใบสมัคร" };

const ApplicationsPage = async () => {
    const applications = await getApplications();

    return (
        <div className="grid gap-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">ใบสมัครของคุณ</h1>
                    <p className="text-sm text-muted-foreground">ทั้งหมด {applications.length} ใบ</p>
                </div>
                <ApplicationForm />
            </div>

            {applications.length === 0 ? (
                <div className="rounded-xl border border-dashed bg-card p-12 text-center">
                    <p className="font-medium">ยังไม่มีใบสมัคร</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                        กด &ldquo;เพิ่มใบสมัคร&rdquo; เพื่อบันทึกงานแรกที่คุณสนใจ
                    </p>
                </div>
            ) : (
                <>
                    <PipelineSummary applications={applications} />
                    <ul className="grid gap-2">
                        {applications.map((application) => (
                            <ApplicationRow key={application.id} application={application} />
                        ))}
                    </ul>
                </>
            )}
        </div>
    );
};

export default ApplicationsPage;
