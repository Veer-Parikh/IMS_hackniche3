export const analyzeInventory = async (req, res) => {
  const { prompt } = req.body;
  if (typeof prompt !== "string" || prompt.length < 20) {
    return res.status(400).json({ error: "A valid analysis prompt is required" });
  }
  if (!process.env.GEMINI_API_KEY) {
    return res.status(503).json({ error: "AI analysis is not configured on the server" });
  }

  try {
    const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(process.env.GEMINI_API_KEY)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
      }
    );
    const data = await response.json();
    if (!response.ok) {
      console.error("Gemini analysis failed", { status: response.status, error: data?.error?.message });
      return res.status(502).json({ error: "AI analysis failed upstream" });
    }

    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) return res.status(502).json({ error: "AI returned no analysis" });
    return res.json({ text });
  } catch (error) {
    console.error("Inventory analysis request failed", error);
    return res.status(502).json({ error: "Unable to reach AI analysis service" });
  }
};
