import type { PostingCatalog, SuspiciousKeywordSource } from '../job-posting.types';

export class InMemoryPostingCatalog implements PostingCatalog {
  constructor(
    private readonly categoryIds: readonly string[],
    private readonly areaIds: readonly string[],
  ) {}

  async isCategoryVisible(id: string): Promise<boolean> {
    return this.categoryIds.includes(id);
  }

  async isAreaVisible(id: string): Promise<boolean> {
    return this.areaIds.includes(id);
  }
}

export class InMemoryKeywordSource implements SuspiciousKeywordSource {
  constructor(private readonly keywords: readonly string[]) {}

  async listActive(): Promise<string[]> {
    return [...this.keywords];
  }
}
