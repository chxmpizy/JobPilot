import { STATUS_STYLE } from "../../libs/status";
import { Application, STATUSES } from "../../libs/types";

// แถบเดียวบอกว่าใบสมัครกระจายอยู่ขั้นไหนบ้าง ความยาวแต่ละช่วงตามจำนวนใบ
const PipelineSummary = ({ applications }: { applications: Application[] }) => {
    const counts = STATUSES.map((status) => ({
        status,
        count: applications.filter((item) => item.status === status).length,
    }));

    return (
        <section aria-label="สรุปตามขั้น" className="grid gap-4 rounded-xl border bg-card p-5">
            <div aria-hidden className="flex h-3 gap-0.5 overflow-hidden rounded-full">
                {counts
                    .filter(({ count }) => count > 0)
                    .map(({ status, count }) => (
                        <div key={status} className={STATUS_STYLE[status].dot} style={{ flexGrow: count }} />
                    ))}
            </div>
            <dl className="flex flex-wrap gap-2 text-sm">
                {counts.map(({ status, count }) => (
                    <div key={status} className="flex items-center gap-2 rounded-md border bg-secondary px-3 py-1.5">
                        <span aria-hidden className={`size-2.5 rounded-full ${STATUS_STYLE[status].dot}`} />
                        <dt className="text-muted-foreground">{STATUS_STYLE[status].label}</dt>
                        <dd className="font-semibold tabular-nums">{count}</dd>
                    </div>
                ))}
            </dl>
        </section>
    );
};

export default PipelineSummary;
