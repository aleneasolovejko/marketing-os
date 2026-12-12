// ob.content: AI-помічник. Розгортання: supabase functions deploy ai
// Ключ зберігається як секрет: supabase secrets set ANTHROPIC_API_KEY=...
// Ключ ніколи не пишемо в код застосунку.
const CHARS: Record<string, string> = {
  ronbi: "Ронбі, помічник з ідей і творчості",
  konbi: "Конбі, помічник із системи і стратегії",
  lilia: "Ліля, помічниця з саду і звичок",
  sonka: "Сонька, помічниця з плану дня",
  doshchyk: "Дощик, помічник з клієнтів і грошей",
  iskra: "Іскра, помічниця з настрою і підтримки",
  pytaiko: "Питайко, помічник з уроків і квізів",
  olivchyk: "Олівчик, помічник з текстів і сценаріїв",
};
const cors = { "access-control-allow-origin": "*", "access-control-allow-headers": "content-type, authorization", "access-control-allow-methods": "POST, OPTIONS" };
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const { char, profile, plan, messages } = await req.json();
    const who = CHARS[char] || CHARS.ronbi;
    const system = `Ти ${who} у застосунку ob.content. Він допомагає творчим людям, які не розбираються в маркетингу, системно вести блог і отримувати з нього клієнтів. Пиши українською, тепло, просто, без жаргону, коротко, на «ти». Враховуй РДУГ: маленькі кроки, один фокус. Профіль людини: ${JSON.stringify(profile || {})}. Її план: ${JSON.stringify(plan || [])}.`;
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "x-api-key": Deno.env.get("ANTHROPIC_API_KEY") ?? "", "anthropic-version": "2023-06-01", "content-type": "application/json" },
      body: JSON.stringify({ model: "claude-haiku-5-5", max_tokens: 900, system, messages: (messages || []).slice(-12) }),
    });
    const j = await r.json();
    const text = (j.content || []).map((c: { text?: string }) => c.text || "").join("");
    return new Response(JSON.stringify({ text }), { headers: { ...cors, "content-type": "application/json" } });
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e) }), { status: 500, headers: { ...cors, "content-type": "application/json" } });
  }
});
