// api/gpt.js
// 𖤍 ᑎᗴYᗰᗩᖇ ᗷOT
// 𖤐 MADE BY TOJI

export default async function handler(req, res) {
  const q = Array.isArray(req.query.q)
    ? req.query.q[0]
    : req.query.q;

  if (!q || !q.trim()) {
    return res.status(400).json({
      success: false,
      message: "⚠️ اكتب سؤالك في ?q=",
      author: "TOJI",
      bot: "ᑎᗴYᗰᗩᖇ ᗷOT"
    });
  }

  try {
    const api = `https://obito-mr-apis.vercel.app/api/ai/simsim?txt=${encodeURIComponent(q)}`;

    const response = await fetch(api);
    const raw = await response.text();

    let data;

    try {
      data = JSON.parse(raw);
    } catch {
      data = { response: raw };
    }

    if (!response.ok) {
      throw new Error(`فشل الاتصال بالخدمة الخارجية: ${response.status}`);
    }

    const reply =
      data.message ||
      data.reply ||
      data.result ||
      data.answer ||
      data.text ||
      data.response ||
      data.output ||
      data.content ||
      data.data?.message ||
      data.data?.reply ||
      data.data?.result ||
      data.data?.answer ||
      data.data?.text ||
      data.data?.response;

    if (!reply || typeof reply !== "string" || !reply.trim()) {
      return res.status(502).json({
        success: false,
        question: q,
        message: "لم يتم العثور على الإجابة",
        upstream: data,
        author: "TOJI",
        bot: "ᑎᗴYᗰᗩᖇ ᗷOT"
      });
    }

    return res.status(200).json({
      success: true,
      question: q,
      reply: reply.trim(),
      author: "TOJI",
      bot: "ᑎᗴYᗰᗩᖇ ᗷOT"
    });

  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err.message || "حدث خطأ غير معروف",
      author: "TOJI",
      bot: "ᑎᗴYᗰᗩᖇ ᗷOT"
    });
  }
}
