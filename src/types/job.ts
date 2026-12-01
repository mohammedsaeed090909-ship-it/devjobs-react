export interface Job {
    guid: string;
    title: string;
    excerpt: string;
    description: string;
    companyName: string;
    companyLogo: string;
    employmentType: string;
    minSalary: number | null;
    maxSalary: number | null;
    salaryPeriod: string;
    currency: string | null;
    seniority: string[];
    locationRestrictions: string[];
    applicationLink: string;
    pubDate: number; // unix seconds
}

export interface JobsResponse {
    jobs: Job[];
    nextCursor: string;
    totalCount: number;
}