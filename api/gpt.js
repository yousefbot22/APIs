// api/ai.js
// 𖤍 ᑎᗴYᗰᗩᖇ ᗷOT
// 𖤐 MADE BY TOJI

export default async function handler(req, res) {
  const { q } = req.query;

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

    if (!response.ok) {
      throw new Error(`فشل الاتصال بالخدمة الخارجية: ${response.status}`);
    }

    const data = await response.json();

    return res.status(200).json({
      success: true,
      question: q,
      reply: data.message || "❌ مفيش رد",
      author: "TOJI",
      bot: "ᑎᗴYᗰᗩᖇ ᗷOT"
    });

  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err.message || "حدث خطأ غير معروف",
      author: "TOJI",
      bot: "ᑎYᗰᗩᖇ ᗷOT"
    });
  }
}
