// ไอคอนเล็ก ๆ ของการ์ดฟีเจอร์ วาดเองด้วย SVG ใช้สีตามตัวหนังสือ (currentColor)
const ICONS = {
    bar: (
        <>
            <rect x="3" y="10" width="18" height="4" rx="2" />
            <path d="M9 10v4M14 10v4M18 10v4" />
        </>
    ),
    board: (
        <>
            <rect x="3" y="4" width="5" height="16" rx="1.5" />
            <rect x="10" y="4" width="5" height="10" rx="1.5" />
            <rect x="17" y="4" width="4" height="13" rx="1.5" />
        </>
    ),
    add: (
        <>
            <rect x="3" y="3" width="18" height="18" rx="3" />
            <path d="M12 8v8M8 12h8" />
        </>
    ),
    lock: (
        <>
            <rect x="5" y="11" width="14" height="10" rx="2" />
            <path d="M8 11V8a4 4 0 0 1 8 0v3" />
        </>
    ),
};

export type IconName = keyof typeof ICONS;

const FeatureIcon = ({ name }: { name: IconName }) => (
    <svg
        aria-hidden
        viewBox="0 0 24 24"
        className="size-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        {ICONS[name]}
    </svg>
);

export default FeatureIcon;
