const { posts, esc, plain, origin } = require("../lib/db.js");
exports.handler = async (event) => {
  const o = origin(event), id = String((event.queryStringParameters || {}).id || "").replace(/[^\w-]/g, "");
  try {
    const p = id && (await posts("&id=eq." + encodeURIComponent(id)))[0];
    if (!p) return { statusCode: 302, headers: { Location: o + "/" }, body: "" };
    const d = esc(plain(p.body).slice(0, 155)), t = esc(p.title) + " – Plotlines", u = `${o}/p/${encodeURIComponent(p.id)}`;
    const img = /^https:\/\//.test(p.cover || "") ? `<meta property="og:image" content="${esc(p.cover)}"><meta name="twitter:image" content="${esc(p.cover)}">` : "";
    const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${t}</title><meta name="description" content="${d}"><link rel="canonical" href="${u}"><meta property="og:type" content="article"><meta property="og:site_name" content="Plotlines"><meta property="og:title" content="${t}"><meta property="og:description" content="${d}"><meta property="og:url" content="${u}"><meta name="twitter:card" content="${img ? "summary_large_image" : "summary"}">${img}<script>location.replace("/#post-${esc(p.id)}")</script></head><body><h1>${esc(p.title)}</h1><p>${d}…</p><p><a href="/#post-${esc(p.id)}">Read the full post on Plotlines</a></p></body></html>`;
    return { statusCode: 200, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=300" }, body: html };
  } catch (e) { return { statusCode: 302, headers: { Location: o + "/" }, body: "" }; }
};
