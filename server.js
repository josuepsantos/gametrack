const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const root = __dirname;
const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
};
const cache = new Map();
const metacritic = require("./api/metacritic.js");
async function steamData(url) {
  const type = url.searchParams.get("type");
  const id = url.searchParams.get("id") || "";
  const term = (url.searchParams.get("term") || "").slice(0, 120);
  let target;
  if (type === "details" && /^\d+$/.test(id))
    target = `https://store.steampowered.com/api/appdetails?appids=${id}&cc=us&l=english`;
  else if (type === "search" && term)
    target = `https://store.steampowered.com/api/storesearch/?term=${encodeURIComponent(term)}&l=english&cc=us`;
  else if (type === "featured")
    target =
      "https://store.steampowered.com/api/featuredcategories/?cc=br&l=portuguese";
  else return { status: 400, body: { error: "Unsupported Steam request." } };
  const key = `${type}:${id}:${term}`;
  const saved = cache.get(key);
  if (saved && saved.until > Date.now())
    return { status: 200, body: saved.body };
  const response = await fetch(target, {
    headers: { Accept: "application/json" },
  });
  if (!response.ok)
    return {
      status: 502,
      body: { error: "Steam Store is temporarily unavailable." },
    };
  const raw = await response.json();
  const body = type === "details" ? raw?.[id]?.data || null : raw;
  if (!body)
    return { status: 404, body: { error: "No public Steam data found." } };
  cache.set(key, { body, until: Date.now() + 30 * 60 * 1000 });
  return { status: 200, body };
}
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://127.0.0.1");
  if (url.pathname === "/api/metacritic") {
    try {
      const result = await metacritic.lookup(
        (url.searchParams.get("title") || "").slice(0, 160),
      );
      res.writeHead(200, {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "public, max-age=3600",
      });
      res.end(JSON.stringify(result));
    } catch (e) {
      res.writeHead(502, { "Content-Type": "application/json; charset=utf-8" });
      res.end(
        JSON.stringify({
          found: false,
          source: "Metacritic",
          error: "Metacritic could not be reached.",
        }),
      );
    }
    return;
  }
  if (url.pathname === "/api/steam") {
    try {
      const result = await steamData(url);
      res.writeHead(result.status, {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "public, max-age=1800",
      });
      res.end(JSON.stringify(result.body));
    } catch (e) {
      res.writeHead(502, { "Content-Type": "application/json; charset=utf-8" });
      res.end(JSON.stringify({ error: "Unable to fetch Steam Store data." }));
    }
    return;
  }
  const relative = decodeURIComponent(
    url.pathname === "/" ? "/index.html" : url.pathname,
  );
  const file = path.resolve(root, "." + relative);
  if (file !== root && !file.startsWith(root + path.sep)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }
  fs.readFile(file, (error, contents) => {
    if (error) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Not found");
      return;
    }
    res.writeHead(200, {
      "Content-Type":
        mime[path.extname(file).toLowerCase()] || "application/octet-stream",
      "Cache-Control": "no-cache",
    });
    res.end(contents);
  });
});
const port = Number(process.env.PORT) || 3000;
server.listen(port, "127.0.0.1", () =>
  console.log(`GameTrack local server: http://127.0.0.1:${port}`),
);
