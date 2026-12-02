const { posts, esc, plain, origin } = require("../lib/db.js");
exports.handler = async (event) => {
  try {
    const o = origin(event), list = (await posts("&limit=30"));
    const items = list.map(p => `<item><title>${esc(p.title)}</title><link>${o}/p/${encodeURIComponent(p.id)}</link><guid isPermaLink="true">${o}/p/${encodeURIComponent(p.id)}</guid><pubDate>${new Date(p.date + "T00:00:00Z").toUTCString()}</pubDate><description>${esc(plain(p.body).slice(0, 300))}</description></item>`).join("");
    const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Plotlines</title><link>${o}/</link><description>Writing about land, surveying and the records that hold them together.</description><language>en</language>${items}</channel></rss>`;
    return { statusCode: 200, headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "public, max-age=900" }, body: xml };
  } catch (e) { return { statusCode: 502, body: "Feed unavailable" }; }
};

