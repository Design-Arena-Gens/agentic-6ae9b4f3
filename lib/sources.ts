import { SourceDefinition } from "./types";

export const PHARMA_SOURCES: SourceDefinition[] = [
  {
    id: "pfizer",
    name: "Pfizer",
    rssUrl: "https://news.google.com/rss/search?q=site:pfizer.com%20biosimilar&hl=en-US&gl=US&ceid=US:en",
    homeUrl: "https://www.pfizer.com/news/hub/press-releases",
    tagLine: "Press releases filtered for biosimilar announcements"
  },
  {
    id: "amgen",
    name: "Amgen",
    rssUrl: "https://news.google.com/rss/search?q=site:amgen.com%20biosimilar&hl=en-US&gl=US&ceid=US:en",
    homeUrl: "https://www.amgen.com/newsroom/press-releases",
    tagLine: "Filtered Amgen newsroom feed"
  },
  {
    id: "novartis",
    name: "Novartis",
    rssUrl: "https://news.google.com/rss/search?q=site:novartis.com%20biosimilar&hl=en-US&gl=US&ceid=US:en",
    homeUrl: "https://www.novartis.com/news/media-releases",
    tagLine: "Novartis media releases"
  },
  {
    id: "sandoz",
    name: "Sandoz",
    rssUrl: "https://news.google.com/rss/search?q=site:sandoz.com%20biosimilar&hl=en-US&gl=US&ceid=US:en",
    homeUrl: "https://www.sandoz.com/news/media-releases",
    tagLine: "Biosimilar leader"
  },
  {
    id: "biogen",
    name: "Biogen",
    rssUrl: "https://news.google.com/rss/search?q=site:biogen.com%20biosimilar&hl=en-US&gl=US&ceid=US:en",
    homeUrl: "https://investors.biogen.com/news-releases/news-release-rss-feeds",
    tagLine: "Investor newsroom"
  },
  {
    id: "merck",
    name: "Merck",
    rssUrl: "https://news.google.com/rss/search?q=site:merck.com%20biosimilar&hl=en-US&gl=US&ceid=US:en",
    homeUrl: "https://www.merck.com/news/press-releases/",
    tagLine: "MSD global releases"
  },
  {
    id: "samsung-bioepis",
    name: "Samsung Bioepis",
    rssUrl: "https://news.google.com/rss/search?q=site:samsungbioepis.com%20biosimilar&hl=en-US&gl=US&ceid=US:en",
    homeUrl: "https://www.samsungbioepis.com/en/newsroom/press-release",
    tagLine: "Biosimilar specialist"
  },
  {
    id: "teva",
    name: "Teva Pharmaceuticals",
    rssUrl: "https://news.google.com/rss/search?q=site:tevapharm.com%20biosimilar&hl=en-US&gl=US&ceid=US:en",
    homeUrl: "https://www.tevapharm.com/news-and-media/press-releases/",
    tagLine: "Generics and biosimilars"
  },
  {
    id: "fresenius",
    name: "Fresenius Kabi",
    rssUrl: "https://news.google.com/rss/search?q=site:fresenius-kabi.com%20biosimilar&hl=en-US&gl=US&ceid=US:en",
    homeUrl: "https://www.fresenius-kabi.com/company/news",
    tagLine: "Healthcare company"
  },
  {
    id: "viatris",
    name: "Viatris",
    rssUrl: "https://news.google.com/rss/search?q=site:viatris.com%20biosimilar&hl=en-US&gl=US&ceid=US:en",
    homeUrl: "https://newsroom.viatris.com/",
    tagLine: "Global healthcare"
  }
];

export const BIOSIMILAR_KEYWORDS = [
  "biosimilar",
  "bio-similar",
  "biosimilars",
  "adalimumab",
  "trastuzumab",
  "bevacizumab",
  "etanercept",
  "infliximab",
  "rituximab",
  "pegfilgrastim",
  "ranibizumab"
];
