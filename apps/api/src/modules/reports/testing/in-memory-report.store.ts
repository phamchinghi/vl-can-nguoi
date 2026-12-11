import { JobStatus } from '@can-nguoi/shared';
import type { NewReport, ReportStore, ReportTarget } from '../reports.types';

interface StoredReport extends NewReport {
  createdAt: Date;
  isAbuseFlagged: boolean;
}

export class InMemoryReportStore implements ReportStore {
  readonly jobs = new Map<string, ReportTarget>();
  readonly reports: StoredReport[] = [];
  readonly hidden: string[] = [];

  constructor(private readonly now: () => Date) {}

  seedJob(jobId: string, target: ReportTarget): void {
    this.jobs.set(jobId, target);
  }

  async findTarget(jobId: string): Promise<ReportTarget | null> {
    return this.jobs.get(jobId) ?? null;
  }

  async hasReported(userId: string, jobId: string): Promise<boolean> {
    return this.reports.some((item) => item.reporterId === userId && item.jobId === jobId);
  }

  async countSince(userId: string, since: Date): Promise<number> {
    return this.reports.filter((r) => r.reporterId === userId && r.createdAt >= since).length;
  }

  async flagSince(userId: string, since: Date): Promise<void> {
    for (const report of this.reports) {
      if (report.reporterId === userId && report.createdAt >= since) report.isAbuseFlagged = true;
    }
  }

  async add(report: NewReport): Promise<void> {
    this.reports.push({ ...report, createdAt: this.now(), isAbuseFlagged: false });
  }

  async countNewReporters(jobId: string): Promise<number> {
    return this.reports.filter((item) => item.jobId === jobId).length;
  }

  async hideJob(jobId: string): Promise<void> {
    const target = this.jobs.get(jobId);
    if (target) this.jobs.set(jobId, { ...target, status: JobStatus.Hidden });
    this.hidden.push(jobId);
  }
}
