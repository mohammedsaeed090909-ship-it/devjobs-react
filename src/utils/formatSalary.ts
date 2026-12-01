import type { Job } from "../types/job";

export function formatSalary(job: Job) {
    if (job.minSalary == null || job.maxSalary == null) return "Salary not listed";
    const cur = job.currency ?? "";
    return `${cur} ${job.minSalary.toLocaleString()} - ${job.maxSalary.toLocaleString()} / ${job.salaryPeriod}`;
}