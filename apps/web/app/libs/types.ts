export const STATUSES = ["interested", "applied", "interview", "offer", "rejected"] as const;
export type Status = (typeof STATUSES)[number];

export type Application = {
    id: number;
    company: string;
    position: string;
    status: Status;
    url: string | null;
    applied_at: string | null;
};

export type User = {
    id: number;
    name: string;
    email: string;
};
