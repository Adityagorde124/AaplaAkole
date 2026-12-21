import { NextResponse } from "next/server";

export interface AkoleNewsItem {
  id: string;
  title: string;
  url: string;
  source: string;
}

const ESAKAL_TOPIC_URL = "https://www.esakal.com/topic/akole";

const AKOLE_KEYWORDS = [
  "अकोले",
  "भंडारदरा",
  "कळसूबाई",
  "राजूर",
  "कोतूळ",
  "निळवंडे",
  "हरिश्चंद्रगड",
  "akole",
  "bhandardara",
  "kalsubai",
  "rajur",
  "kotul",
  "nilwande",
  "harishchandragad"
];

const FALLBACK_NEWS: AkoleNewsItem[] = [
  {
    id: "fallback-1",
    title: "अकोले तालुका व भंडारदरा परिसरातील ताज्या बातम्या सकाळवर पहा",
    url: ESAKAL_TOPIC_URL,
    source: "सकाळ (eSakal)"
  },
  {
    id: "fallback-2",
    title: "कळसूबाई, हरिश्चंद्रगड व निळवंडे धरणाबाबत अद्ययावत वृत्तांत",
    url: ESAKAL_TOPIC_URL,
    source: "सकाळ (eSakal)"
  },
  {
    id: "fallback-3",
    title: "राजूर, कोतूळ व अकोले तालुक्यातील विकासकामे आणि स्थानिक घडामोडी",
    url: ESAKAL_TOPIC_URL,
    source: "सकाळ (eSakal)"
  }
];

function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/\s+/g, " ")
    .trim();
}

function stripTags(html: string): string {
  return decodeHtmlEntities(html.replace(/<[^>]*>/g, " "));
}

function matchesAkoleKeywords(text: string): boolean {
  const lower = text.toLowerCase();
  return AKOLE_KEYWORDS.some((kw) => lower.includes(kw));
}

function normalizeEsakalUrl(href: string): string | null {
  if (!href || href.startsWith("#") || href.startsWith("javascript:")) {
    return null;
  }
  const full = href.startsWith("http")
    ? href
    : href.startsWith("/")
      ? `https://www.esakal.com${href}`
      : `https://www.esakal.com/${href}`;

  if (!full.includes("esakal.com")) return null;
  if (full === ESAKAL_TOPIC_URL || full.includes("/topic/")) return null;
  return full;
}

function parseEsakalHeadlines(html: string): AkoleNewsItem[] {
  const seenUrls = new Set<string>();
  const seenTitles = new Set<string>();
  const items: AkoleNewsItem[] = [];

  const anchorRegex = /<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  let match: RegExpExecArray | null;

  while ((match = anchorRegex.exec(html)) !== null) {
    const url = normalizeEsakalUrl(match[1]);
    if (!url || seenUrls.has(url)) continue;

    const title = stripTags(match[2]);
    if (title.length < 18 || title.length > 220) continue;
    if (!matchesAkoleKeywords(title)) continue;
    if (seenTitles.has(title)) continue;

    seenUrls.add(url);
    seenTitles.add(title);
    items.push({
      id: `esakal-${items.length + 1}`,
      title,
      url,
      source: "सकाळ (eSakal)"
    });

    if (items.length >= 6) break;
  }

  return items;
}

export async function GET() {
  try {
    const response = await fetch(ESAKAL_TOPIC_URL, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
        Accept: "text/html,application/xhtml+xml"
      },
      next: { revalidate: 1800 }
    });

    if (!response.ok) {
      return NextResponse.json({
        items: FALLBACK_NEWS,
        sourceUrl: ESAKAL_TOPIC_URL,
        fallback: true,
        fetchedAt: new Date().toISOString()
      });
    }

    const html = await response.text();
    const parsed = parseEsakalHeadlines(html);

    if (parsed.length === 0) {
      return NextResponse.json({
        items: FALLBACK_NEWS,
        sourceUrl: ESAKAL_TOPIC_URL,
        fallback: true,
        fetchedAt: new Date().toISOString()
      });
    }

    return NextResponse.json({
      items: parsed,
      sourceUrl: ESAKAL_TOPIC_URL,
      fallback: false,
      fetchedAt: new Date().toISOString()
    });
  } catch {
    return NextResponse.json({
      items: FALLBACK_NEWS,
      sourceUrl: ESAKAL_TOPIC_URL,
      fallback: true,
      fetchedAt: new Date().toISOString()
    });
  }
}
