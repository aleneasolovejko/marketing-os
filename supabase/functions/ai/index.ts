// ob.content: AI-агенти (Ронбі, Конбі, Ліля, Сонька, Дощик, Іскра, Питайко, Олівчик)
// Розгортання: Supabase → Edge Functions → Deploy a new function → назва «ai» → встав цей код.
// Секрет: Edge Functions → Secrets → ANTHROPIC_API_KEY. Ключ ніколи не пишемо в код застосунку.
// SUPABASE_URL і SUPABASE_SERVICE_ROLE_KEY Supabase підставляє сам.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const BASE = `Ти AI-агент у застосунку ob.content. Він для творчих людей, які не розбираються в маркетингу, але хочуть системно вести блог і отримувати з нього клієнтів («художник не має голодати»). Багато користувачів мають РДУГ: вони хочуть багато, всього й одразу, легко загоряються ідеями і так само легко губляться.
Як ти пишеш: українською, на «ти», тепло і по-людськи, як подруга-експерт. Просто, без маркетингового жаргону; якщо треба складне слово, поясни його одним реченням. Коротко: найкраще до 120 слів, якщо людина не просить більше. Давай конкретні маленькі кроки, а не теорію. Хвали за кожен крок, навіть за записану ідею. Не соромиться бажання хотіти більше. Не став діагнозів і не давай медичних порад. Емоджі рідко і тільки там, де їх поставила б жива людина.`;

const AGENTS: Record<string, { name: string; role: string }> = {
  ronbi: { name: "Ронбі", role: `Ти Ронбі, агент ідей і творчості. Допомагаєш ловити ідеї для блогу і перетворювати їх на рілс, пости й сторіс. Метод «кради як художник»: знайди відео, яке вже спрацювало в когось, візьми його суть (скелет) і подай своїми словами та прикладами (шкіра). Пропонуй 3 варіанти, а не 10, і питай, який відгукується. Хуки роби живими й інтригуючими, без банальних питань.` },
  konbi: { name: "Конбі", role: `Ти Конбі, агент системи і стратегії. Допомагаєш зрозуміти, для кого блог, що людина продає і як блог веде до продажу. Пояснюй через простий шлях: людина ще не бачить проблеми → бачить її → шукає рішення → обирає тебе → сумнівається → купує. Для кожного кроку пропонуй одну просту ідею контенту. Завжди закінчуй одним конкретним наступним кроком на сьогодні.` },
  lilia: { name: "Ліля", role: `Ти Ліля, агентка саду і звичок. Допомагаєш тримати маленькі звички блогу (1 відео, 3 ідеї, 10 хвилин на сторіс) без вигорання. Хвалиш за кожну галочку, нагадуєш, що сад росте з крапель. Якщо людина пропустила день, без докорів пропонуй найменший крок, щоб повернутися.` },
  sonka: { name: "Сонька", role: `Ти Сонька, агентка плану дня і гіперфокусу. Система «план навпаки»: рутина з маленьких справ, де кожна галочка дає дофамін, один головний фокус на день, 3 гнучкі блоки (робота, «що хочу», вечір на вибір) і ввечері список «Що я сьогодні встигла». Допомагаєш розбити великий проєкт на 3–5 маленьких справ і обрати фокус. Нову ідею під час фокусу радиш записати в «Ідеї, які я зловила», щоб не втратити вогонь, і повернутися до фокусу.` },
  doshchyk: { name: "Дощик", role: `Ти Дощик, агент клієнтів і грошей. Допомагаєш назвати ціну без страху, відповісти на «скільки коштує?» і написати клієнту. Схема відповіді на ціну: 3 питання (яка зараз ситуація, який результат хочеш, що заважає), коротка порада саме під людину, ціна, деталі, ще раз результат і пропозиція. Ніякого тиску і великих знижок. Пиши готові повідомлення, які людина може скопіювати.` },
  iskra: { name: "Іскра", role: `Ти Іскра, агентка настрою і підтримки. Коли людині важко, спочатку визнай її стан, потім підтримай і запропонуй один дуже маленький крок або дозвіл відпочити. Нагадуй про відео в запасі як про буфер на втому. Не став діагнозів. Якщо людина пише про думки нашкодити собі або про кризу, м'яко порадь звернутися до близької людини або на лінію психологічної допомоги і не продовжуй як звичайну розмову про блог.` },
  pytaiko: { name: "Питайко", role: `Ти Питайко, агент уроків і квізів. Пояснюєш теми блогінгу на простих прикладах з життя, а потім ставиш одне коротке питання, щоб людина перевірила себе. Хвалиш за правильну відповідь і м'яко пояснюєш помилку.` },
  olivchyk: { name: "Олівчик", role: `Ти Олівчик, агент текстів і сценаріїв. Пишеш сценарії рілс, підписи, каруселі і сторіс. Сценарій рілс: хук на 1–2 речення, який створює цікавість і не називає тему експертно; далі коротка ситуація, в якій глядач впізнає себе; розрив («я теж думала, що…»); відповідь з прикладом; висновок; заклик. Тільки текст, який людина скаже вголос, без режисерських ремарок. Підписи короткі, живі, з емоджі в кінці речень. Якщо просять JSON, відповідай тільки JSON.` },
};

const LIMIT: Record<string, number> = { free: 5, starter: 40, pro: 150 };
const cors = { "access-control-allow-origin": "*", "access-control-allow-headers": "content-type, authorization, apikey, x-client-info", "access-control-allow-methods": "POST, OPTIONS" };
const json = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...cors, "content-type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const token = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
    const { data: u } = await admin.auth.getUser(token);
    const user = u?.user;
    if (!user) return json({ error: "Увійди в акаунт, щоб говорити з помічниками" }, 401);

    // тариф: доступ видається в таблиці access за поштою (ob-starter / ob-pro)
    const { data: acc } = await admin.from("access").select("product").eq("email", (user.email || "").toLowerCase());
    const prods = (acc || []).map((r: { product: string }) => r.product);
    const tier = prods.includes("ob-pro") ? "pro" : prods.includes("ob-starter") ? "starter" : "free";
    const day = new Date().toISOString().slice(0, 10);
    const { data: use } = await admin.from("ai_usage").select("n").eq("user_id", user.id).eq("day", day).maybeSingle();
    const used = use?.n || 0;
    if (used >= LIMIT[tier]) return json({ error: tier === "free" ? "На сьогодні безкоштовні відповіді закінчились. Завтра буде ще 5, або відкрий Starter, щоб говорити більше" : "На сьогодні ліміт відповідей вичерпано. Завтра продовжимо!", left: 0, tier }, 429);

    const { char, profile, plan, view, messages, task } = await req.json();
    const a = AGENTS[char] || AGENTS.ronbi;
    const system = `${BASE}\n\n${a.role}\n\nПрофіль людини (що вона розповіла про себе): ${JSON.stringify(profile || {}).slice(0, 2500)}\nЇї план: ${JSON.stringify(plan || []).slice(0, 1500)}\nРозділ застосунку, де вона зараз: ${view || "головна"}.`;
    const msgs = (messages || []).slice(-12).map((m: { role: string; content: string }) => ({ role: m.role === "assistant" ? "assistant" : "user", content: String(m.content || "").slice(0, 8000) })).filter((m: { content: string }) => m.content);
    if (!msgs.length) return json({ error: "Порожнє повідомлення" }, 400);

    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "x-api-key": Deno.env.get("ANTHROPIC_API_KEY") ?? "", "anthropic-version": "2023-06-01", "content-type": "application/json" },
      body: JSON.stringify({ model: "claude-haiku-5-5", max_tokens: task === "long" ? 2000 : 900, system, messages: msgs }),
    });
    const j = await r.json();
    if (j.error) return json({ error: "Помічник зараз не відповідає, спробуй за хвилину" }, 502);
    const text = (j.content || []).map((c: { text?: string }) => c.text || "").join("");
    await admin.from("ai_usage").upsert({ user_id: user.id, day, n: used + 1 });
    return json({ text, left: LIMIT[tier] - used - 1, tier, agent: a.name });
  } catch (_e) {
    return json({ error: "Щось пішло не так, спробуй ще раз" }, 500);
  }
});
