const URL_ = "https://lkhixiubpxjyecnltkjx.supabase.co";
const KEY = "sb_publishable_npEHUPleZ1GebbSNidRp6w_FfqT6-Sk";
exports.posts = async (extra = "") => {
  const r = await fetch(`${URL_}/rest/v1/posts?select=id,title,date,body,cover&published=eq.true&order=date.desc${extra}`,
    { headers: { apikey: KEY, Authorization: "Bearer " + KEY } });
  if (!r.ok) throw new Error("Database error " + r.status);
  return r.json();
};
exports.esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
exports.plain = t => String(t).replace(/^!map\(.*$/gm, "").replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
  .replace(/[#>*\-]/g, "").replace(/\s+/g, " ").trim();
exports.origin = e => "https://" + (e.headers["x-forwarded-host"] || e.headers.host);

