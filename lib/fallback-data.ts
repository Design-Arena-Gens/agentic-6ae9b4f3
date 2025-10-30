import type { NewsItem, SopCategory } from "./types";

const RAW_FALLBACK: Array<{
  sourceId: string;
  sourceName: string;
  title: string;
  link: string;
  publishedAt: string;
  summary: string;
  categories: SopCategory[];
}> = [
  {
    sourceId: "pfizer",
    sourceName: "Pfizer",
    title: "Pfizer submits BLA for adalimumab biosimilar in U.S.",
    link: "https://www.pfizer.com/news/press-release/fallback-adalimumab",
    publishedAt: "2024-09-12T09:00:00Z",
    summary:
      "Submission includes comprehensive analytical and clinical comparability data supporting interchangeability designation for Humira biosimilar candidate.",
    categories: ["Regulatory & Approval", "Follow-up Required"]
  },
  {
    sourceId: "amgen",
    sourceName: "Amgen",
    title: "Amgen and Samsung Bioepis expand biosimilar manufacturing partnership",
    link: "https://www.amgen.com/newsroom/fallback-samsung",
    publishedAt: "2024-10-03T11:30:00Z",
    summary:
      "Collaboration extends to next-generation oncology biosimilars with joint investment in bulk drug substance capacity in Incheon, South Korea.",
    categories: ["Strategy & Partnerships", "Manufacturing & Supply"]
  },
  {
    sourceId: "sandoz",
    sourceName: "Sandoz",
    title: "Sandoz launches pegfilgrastim biosimilar in 12 EU markets",
    link: "https://www.sandoz.com/news/fallback-pegfilgrastim",
    publishedAt: "2024-08-22T07:00:00Z",
    summary:
      "Launch follows coordinated market access activities and includes comprehensive patient support programs in Germany, France, and Italy.",
    categories: ["Market Launch & Commercial", "Follow-up Required"]
  },
  {
    sourceId: "biogen",
    sourceName: "Biogen",
    title: "Biogen announces Phase III results for ranibizumab biosimilar",
    link: "https://investors.biogen.com/news/fallback-ranibizumab",
    publishedAt: "2024-07-18T12:00:00Z",
    summary:
      "Study met primary endpoint of visual acuity non-inferiority versus reference product in neovascular AMD, supporting global submissions in 2025.",
    categories: ["Clinical & Evidence"]
  },
  {
    sourceId: "merck",
    sourceName: "Merck",
    title: "Merck invests in Ireland biologics facility to support biosimilar pipeline",
    link: "https://www.merck.com/news/fallback-ireland",
    publishedAt: "2024-11-05T14:15:00Z",
    summary:
      "€250M expansion adds fill-finish capacity and technology transfer suites tailored for complex immunology biosimilars.",
    categories: ["Manufacturing & Supply", "Strategy & Partnerships"]
  },
  {
    sourceId: "viatris",
    sourceName: "Viatris",
    title: "Viatris secures tender for trastuzumab biosimilar across Latin America",
    link: "https://newsroom.viatris.com/fallback-trastuzumab",
    publishedAt: "2024-10-27T10:45:00Z",
    summary:
      "Multi-country agreement covers public hospital supply through 2027 with focus on pharmacist education and pharmacovigilance reporting.",
    categories: ["Market Launch & Commercial", "Follow-up Required"]
  }
];

export function getFallbackNews(): NewsItem[] {
  return RAW_FALLBACK.map((item) => ({
    ...item,
    publishedAt: new Date(item.publishedAt),
    relevanceScore: 6,
    contentSnippet: item.summary,
    isoDate: item.publishedAt
  }));
}
