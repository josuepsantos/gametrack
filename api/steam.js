// Vercel same-origin proxy for Steam Store data. Limits requests to the three
// public read-only endpoints used by the front end.
module.exports = async function handler(req, res) {
  const type = String(req.query?.type || "");
  const id = String(req.query?.id || "");
  const term = String(req.query?.term || "").slice(0, 120);
  let upstream;
  if (type === "details" && /^\d+$/.test(id)) {
    upstream = `https://store.steampowered.com/api/appdetails?appids=${id}&cc=us&l=english`;
  } else if (type === "search" && term) {
    upstream = `https://store.steampowered.com/api/storesearch/?term=${encodeURIComponent(term)}&l=english&cc=us`;
  } else if (type === "featured") {
    upstream =
      "https://store.steampowered.com/api/featuredcategories/?cc=br&l=portuguese";
  } else {
    res.status(400).json({ error: "Unsupported Steam request." });
    return;
  }

  try {
    const response = await fetch(upstream, {
      headers: { Accept: "application/json" },
    });
    if (!response.ok) {
      res
        .status(502)
        .json({ error: "Steam Store is temporarily unavailable." });
      return;
    }
    const payload = await response.json();
    const result = type === "details" ? payload?.[id]?.data || null : payload;
    res.setHeader(
      "Cache-Control",
      "s-maxage=1800, stale-while-revalidate=86400",
    );
    res
      .status(result ? 200 : 404)
      .json(result || { error: "No public Steam data found." });
  } catch (error) {
    res.status(502).json({ error: "Unable to fetch Steam Store data." });
  }
};
