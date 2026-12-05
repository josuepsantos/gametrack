const cache = new Map();

function slugify(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 120);
}

function normalize(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

async function lookup(title) {
  const key = normalize(title);
  if (!key) return { error: "Game title is required." };
  const saved = cache.get(key);
  if (saved && saved.until > Date.now()) return saved.result;

  const url = `https://www.metacritic.com/game/${slugify(title)}/critic-reviews/?platform=pc`;
  const response = await fetch(url, {
    headers: { Accept: "text/html", "User-Agent": "Mozilla/5.0 GameTrack/1.0" },
  });
  if (!response.ok) {
    const result = { found: false, source: "Metacritic", url };
    cache.set(key, { result, until: Date.now() + 60 * 60 * 1000 });
    return result;
  }
  const html = await response.text();
  const titleText = html
    .match(/<title[^>]*>([^<]+)<\/title>/i)?.[1]
    ?.replace(/\s*-\s*Critic Reviews\s*-\s*Metacritic\s*$/i, "")
    .trim();
  const description =
    html.match(
      /<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i,
    )?.[1] ||
    html.match(
      /<meta[^>]+content=["']([^"']+)["'][^>]+name=["']description["']/i,
    )?.[1] ||
    "";
  const scoreMatch = description.match(/Metascore\s+(\d{1,2}|100)\b/i);
  const titleMatches =
    normalize(titleText) === key ||
    normalize(titleText).includes(key) ||
    key.includes(normalize(titleText));
  const score = titleMatches && scoreMatch ? Number(scoreMatch[1]) : null;
  const result =
    score === null
      ? { found: false, source: "Metacritic", url }
      : { found: true, score, platform: "PC", title: titleText, url };
  cache.set(key, { result, until: Date.now() + 24 * 60 * 60 * 1000 });
  return result;
}

module.exports = async function handler(req, res) {
  const title = String(req.query?.title || "").slice(0, 160);
  try {
    const result = await lookup(title);
    res.setHeader(
      "Cache-Control",
      "s-maxage=3600, stale-while-revalidate=86400",
    );
    res.status(200).json(result);
  } catch {
    res.status(502).json({
      found: false,
      source: "Metacritic",
      error: "Metacritic could not be reached.",
    });
  }
};
module.exports.lookup = lookup;
