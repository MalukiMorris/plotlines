const { posts, origin } = require("../lib/db.js");
exports.handler = async (event) => {
  try {
    const o = origin(event), list = await posts();
    const pages = ["", "#about", "#projects", "#glossary", "#contact"].map(h => `<url><loc>${o}/${h}</loc></url>`);
    const ps = list.map(p => `<url><loc>${o}/p/${encodeURIComponent(p.id)}</loc><lastmod>${p.date}</lastmod></url>`);
    return { statusCode: 200, headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" },
      body: `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages[0]}${ps.join("")}</urlset>` };
  } catch (e) { return { statusCode: 502, body: "Sitemap unavailable" }; }
};
