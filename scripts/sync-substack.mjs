#!/usr/bin/env node
/**
 * Syncs lightweight metadata from https://jeremyjo.substack.com/feed into
 * src/data/substack-feed.json so new Substack essays automatically appear in /lab
 * inside the matching quarterly folder (marked as "soon" until an experiment is built).
 */
import fs from "node:fs";
import path from "node:path";

const FEED_URL = "https://jeremyjo.substack.com/feed";
const OUT_FILE = path.resolve("src/data/substack-feed.json");

function decodeEntities(str = "") {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#8217;/g, "’")
    .replace(/&#8216;/g, "‘")
    .replace(/&#8220;/g, "“")
    .replace(/&#8221;/g, "”")
    .replace(/&#8212;/g, "—")
    .replace(/&#8211;/g, "–")
    .replace(/&#8230;/g, "…")
    .replace(/&nbsp;/g, " ")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
}

function getTag(xml, tag) {
  const re = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, "i");
  const m = xml.match(re);
  return m ? decodeEntities(m[1]).trim() : "";
}

function getEnclosureUrl(xml) {
  const m = xml.match(/<enclosure[^>]+url=["']([^"']+)["']/i);
  return m ? m[1] : "";
}

function stripTags(html = "") {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function slugFromUrl(url = "") {
  try {
    const p = new URL(url).pathname.replace(/\/$/, "");
    const parts = p.split("/");
    return parts[parts.length - 1] || "";
  } catch {
    return url.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }
}

function extractFirstImage(html = "") {
  const m = html.match(/<img[^>]+src=["']([^"']+)["']/i);
  return m ? m[1] : "";
}

function extractHookParagraph(html = "", fallback = "") {
  const matches = [...html.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)];
  for (const m of matches) {
    const t = stripTags(m[1]);
    if (t.length >= 60 && t.length <= 260) return t;
  }
  return fallback;
}

function localImageForSlug(slug) {
  const dir = path.resolve("public/images/substack");
  if (!fs.existsSync(dir)) return "";
  for (const ext of [".jpg", ".jpeg", ".png", ".webp"]) {
    const candidate = path.join(dir, `${slug}${ext}`);
    if (fs.existsSync(candidate)) return `/images/substack/${slug}${ext}`;
  }
  return "";
}

async function main() {
  const soft = process.argv.includes("--soft");
  let existingPosts = [];
  if (fs.existsSync(OUT_FILE)) {
    try {
      const prev = JSON.parse(fs.readFileSync(OUT_FILE, "utf8"));
      if (Array.isArray(prev.posts)) existingPosts = prev.posts;
    } catch {
      existingPosts = [];
    }
  }

  console.log(`Fetching ${FEED_URL} ...`);
  let xml = "";
  try {
    const res = await fetch(FEED_URL, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; JeremyLabSync/1.0)" },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status} fetching Substack feed`);
    xml = await res.text();
  } catch (err) {
    if (soft && existingPosts.length > 0) {
      console.warn(`Substack sync warning (keeping ${existingPosts.length} cached posts): ${err.message}`);
      return;
    }
    throw err;
  }

  const rawItems = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)].map((m) => m[1]);
  const freshPosts = rawItems.map((item) => {
    const title = getTag(item, "title");
    const link = getTag(item, "link");
    const pubDate = getTag(item, "pubDate");
    const rawDesc = getTag(item, "description");
    const rawContent = getTag(item, "content:encoded");
    const slug = slugFromUrl(link);
    const plain = stripTags(rawContent || rawDesc);
    const wordCount = plain ? plain.split(/\s+/).length : 0;
    const readMinutes = Math.max(2, Math.round(wordCount / 220));
    const excerpt = stripTags(rawDesc) || plain.slice(0, 180) + "…";
    const coverImage = localImageForSlug(slug) || getEnclosureUrl(item) || extractFirstImage(rawContent);
    const isoDate = pubDate ? new Date(pubDate).toISOString() : "";
    const formattedDate = pubDate
      ? new Date(pubDate).toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
        })
      : "";
    const hook = extractHookParagraph(rawContent || rawDesc, excerpt);

    return {
      slug,
      title,
      link,
      pubDate: isoDate,
      formattedDate,
      excerpt,
      hook,
      readMinutes,
      coverImage,
    };
  });

  // Merge so older essays remain even if Substack RSS rolls past ~20 items,
  // and always preserve local cover images when available.
  const merged = new Map();
  for (const p of existingPosts) merged.set(p.slug, p);
  for (const p of freshPosts) {
    const prev = merged.get(p.slug);
    merged.set(p.slug, {
      ...p,
      coverImage: localImageForSlug(p.slug) || p.coverImage || prev?.coverImage || "",
    });
  }

  const posts = [...merged.values()].sort((a, b) =>
    (b.pubDate || "").localeCompare(a.pubDate || "")
  );

  fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
  fs.writeFileSync(
    OUT_FILE,
    JSON.stringify({ syncedAt: new Date().toISOString(), feedUrl: FEED_URL, posts }, null, 2)
  );
  console.log(`Synced ${freshPosts.length} RSS posts (${posts.length} total preserved) to ${OUT_FILE}`);
}

main().catch((err) => {
  console.error("Substack sync failed:", err.message);
  process.exit(1);
});
