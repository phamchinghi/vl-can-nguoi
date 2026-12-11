import type { SaveTarget, SavedJobRow, SavedJobsStore } from '../saved-jobs.types';

export interface StoredSave {
  userId: string;
  jobId: string;
}

// Giữ thứ tự thêm: phần tử cuối là tin lưu gần nhất.
export class InMemorySavedJobsStore implements SavedJobsStore {
  readonly jobs: SavedJobRow[] = [];
  readonly saves: StoredSave[] = [];

  async findTarget(jobId: string): Promise<SaveTarget | null> {
    return this.jobs.find((job) => job.id === jobId) ?? null;
  }

  async isSaved(userId: string, jobId: string): Promise<boolean> {
    return this.saves.some((save) => save.userId === userId && save.jobId === jobId);
  }

  async count(userId: string): Promise<number> {
    return this.saves.filter((save) => save.userId === userId).length;
  }

  async add(userId: string, jobId: string): Promise<void> {
    this.saves.push({ userId, jobId });
  }

  async remove(userId: string, jobId: string): Promise<void> {
    await this.removeMany(userId, [jobId]);
  }

  async removeMany(userId: string, jobIds: string[]): Promise<void> {
    const keep = this.saves.filter((s) => s.userId !== userId || !jobIds.includes(s.jobId));
    this.saves.splice(0, this.saves.length, ...keep);
  }

  async listRows(userId: string): Promise<SavedJobRow[]> {
    const mine = this.saves.filter((save) => save.userId === userId).reverse();
    const rows: SavedJobRow[] = [];
    for (const save of mine) {
      const job = this.jobs.find((candidate) => candidate.id === save.jobId);
      if (job) rows.push(job);
    }
    return rows;
  }

  async listIds(userId: string): Promise<string[]> {
    return (await this.listRows(userId)).map((row) => row.id);
  }
}
