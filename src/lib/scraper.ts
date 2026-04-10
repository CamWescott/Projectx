import * as cheerio from "cheerio";
import { ProspectInfo } from "@/types";

export async function scrapeProspectInfo(url: string): Promise<ProspectInfo> {
  try {
    const response = await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
      },
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      return buildFallbackInfo(url);
    }

    const html = await response.text();
    const $ = cheerio.load(html);

    // Remove scripts, styles, and nav elements
    $("script, style, nav, footer, header, iframe, noscript").remove();

    const title = $("title").text().trim();
    const metaDescription = $('meta[name="description"]').attr("content") || "";
    const ogTitle = $('meta[property="og:title"]').attr("content") || "";
    const ogDescription = $('meta[property="og:description"]').attr("content") || "";

    // Extract visible text content (limited)
    const bodyText = $("body")
      .text()
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 3000);

    // Attempt to extract structured info
    const isLinkedIn = url.includes("linkedin.com");

    const info: ProspectInfo = {
      name: extractName(title, ogTitle, isLinkedIn),
      url,
    };

    if (isLinkedIn) {
      info.title = extractFromText(bodyText, ["title", "headline"]);
      info.company = extractFromText(bodyText, ["company", "employer"]);
    }

    // Use meta descriptions for context
    const contextParts = [metaDescription, ogDescription, bodyText.slice(0, 2000)].filter(Boolean);
    info.bio = contextParts.join(" ").slice(0, 2000);

    // Try to identify industry from page content
    info.industry = inferIndustry(bodyText);

    return info;
  } catch {
    return buildFallbackInfo(url);
  }
}

function extractName(title: string, ogTitle: string, isLinkedIn: boolean): string {
  const source = ogTitle || title;

  if (isLinkedIn) {
    // LinkedIn titles: "FirstName LastName - Title | LinkedIn"
    const match = source.match(/^([^-|]+)/);
    if (match) return match[1].trim();
  }

  // Generic: take first meaningful segment
  const cleaned = source.split(/[|\-–—]/)[0].trim();
  return cleaned || "Unknown Prospect";
}

function extractFromText(text: string, keywords: string[]): string | undefined {
  for (const keyword of keywords) {
    const regex = new RegExp(`${keyword}[:\\s]+([^\\n.]{3,60})`, "i");
    const match = text.match(regex);
    if (match) return match[1].trim();
  }
  return undefined;
}

function inferIndustry(text: string): string | undefined {
  const industries: Record<string, string[]> = {
    Technology: ["software", "saas", "developer", "engineering", "tech", "AI", "machine learning"],
    Finance: ["finance", "banking", "investment", "fintech", "trading"],
    Healthcare: ["health", "medical", "pharma", "biotech", "clinical"],
    Marketing: ["marketing", "advertising", "brand", "digital marketing", "SEO"],
    Sales: ["sales", "revenue", "business development", "account executive"],
    "Real Estate": ["real estate", "property", "mortgage", "housing"],
    Education: ["education", "learning", "university", "teaching"],
    Consulting: ["consulting", "advisory", "strategy", "management consulting"],
  };

  const lowerText = text.toLowerCase();
  let bestMatch = "";
  let bestCount = 0;

  for (const [industry, keywords] of Object.entries(industries)) {
    const count = keywords.filter((k) => lowerText.includes(k)).length;
    if (count > bestCount) {
      bestCount = count;
      bestMatch = industry;
    }
  }

  return bestCount >= 2 ? bestMatch : undefined;
}

function buildFallbackInfo(url: string): ProspectInfo {
  // Extract what we can from the URL itself
  const hostname = new URL(url).hostname.replace("www.", "");
  const isLinkedIn = url.includes("linkedin.com");

  let name = "Unknown Prospect";
  if (isLinkedIn) {
    const parts = url.split("/in/");
    if (parts[1]) {
      name = parts[1]
        .split("/")[0]
        .split("?")[0]
        .replace(/-/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase());
    }
  }

  return {
    name,
    url,
    bio: `Prospect found at ${hostname}. Limited information available — emails will be crafted using general best practices.`,
  };
}
