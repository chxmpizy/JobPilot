import { STATUS_STYLE } from "../libs/status";
import { Status } from "../libs/types";

// จุดสี + ชื่อสถานะ ตัวหนังสือใช้สีปกติ เพราะสีอำพันบนพื้นขาวอ่านยาก
const StatusBadge = ({ status }: { status: Status }) => (
    <span className="inline-flex items-center gap-2 text-sm">
        <span aria-hidden className={`size-2.5 rounded-full ${STATUS_STYLE[status].dot}`} />
        {STATUS_STYLE[status].label}
    </span>
);

export default StatusBadge;
