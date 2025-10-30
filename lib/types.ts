export type SopCategory =
  | "Regulatory & Approval"
  | "Market Launch & Commercial"
  | "Clinical & Evidence"
  | "Manufacturing & Supply"
  | "Strategy & Partnerships"
  | "Follow-up Required";

export interface SourceDefinition {
  id: string;
  name: string;
  rssUrl: string;
  tagLine?: string;
  homeUrl: string;
  regions?: string[];
}

export interface RawNewsItem {
  sourceId: string;
  sourceName: string;
  title: string;
  link: string;
  isoDate?: string;
  contentSnippet?: string;
}

export interface NewsItem extends RawNewsItem {
  publishedAt: Date;
  categories: SopCategory[];
  summary: string;
  relevanceScore: number;
}
