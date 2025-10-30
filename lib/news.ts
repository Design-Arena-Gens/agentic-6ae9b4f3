import Parser from "rss-parser";
import dayjs from "dayjs";
import { PHARMA_SOURCES } from "./sources";
import type { NewsItem, RawNewsItem } from "./types";
import {
  categorizeContent,
  matchesBiosimilarKeywords,
  normalizeSummary,
  scoreByKeywordDensity
} from "./classification";
import { getFallbackNews } from "./fallback-data";

const parser = new Parser({
  timeout: 15000,
  requestOptions: {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36",
      Accept: "application/rss+xml, application/xml, text/xml; q=0.9"
    }
  }
});

export interface FetchOptions {
  lookbackDays?: number;
  limitPerSource?: number;
}

const DEFAULT_LOOKBACK_DAYS = 120;
const DEFAULT_LIMIT_PER_SOURCE = 30;

function extractRawItems(feedItems: Parser.Item[], sourceId: string, sourceName: string): RawNewsItem[] {
  return feedItems
    .map((item) => ({
      sourceId,
      sourceName,
      title: item.title ?? "Untitled",
      link: item.link ?? "",
      isoDate: item.isoDate,
      contentSnippet: item.contentSnippet ?? item.content
    }))
    .filter((item) => item.link.length > 0);
}

export async function fetchBiosimilarNews(options?: FetchOptions): Promise<NewsItem[]> {
  const lookbackDays = options?.lookbackDays ?? DEFAULT_LOOKBACK_DAYS;
  const limitPerSource = options?.limitPerSource ?? DEFAULT_LIMIT_PER_SOURCE;
  const earliestDate = dayjs().subtract(lookbackDays, "day");

  const aggregated: NewsItem[] = [];

  await Promise.all(
    PHARMA_SOURCES.map(async (source) => {
      try {
        const feed = await parser.parseURL(source.rssUrl);
        const rawItems = extractRawItems(feed.items.slice(0, limitPerSource), source.id, source.name);

        rawItems.forEach((raw) => {
          const summary = normalizeSummary(raw);
          const haystack = `${raw.title} ${summary}`;
          if (!matchesBiosimilarKeywords(haystack)) {
            return;
          }

          const publishedAt = raw.isoDate ? dayjs(raw.isoDate) : dayjs();
          if (!publishedAt.isValid() || publishedAt.isBefore(earliestDate)) {
            return;
          }

          aggregated.push({
            ...raw,
            summary,
            publishedAt: publishedAt.toDate(),
            categories: categorizeContent(haystack),
            relevanceScore: scoreByKeywordDensity(haystack)
          });
        });
      } catch (error) {
        console.error(`Failed to load feed for ${source.name}:`, error);
      }
    })
  );

  const dedupedMap = new Map<string, NewsItem>();
  aggregated.forEach((item) => {
    const key = item.link || `${item.sourceId}-${item.title}`;
    const existing = dedupedMap.get(key);
    if (!existing || existing.relevanceScore < item.relevanceScore) {
      dedupedMap.set(key, item);
    }
  });

  const sorted = Array.from(dedupedMap.values()).sort((a, b) => {
    if (b.relevanceScore === a.relevanceScore) {
      return b.publishedAt.getTime() - a.publishedAt.getTime();
    }
    return b.relevanceScore - a.relevanceScore;
  });

  if (sorted.length === 0) {
    return getFallbackNews();
  }

  return sorted;
}
