export const linkedinConfig = {
  connected: false,
  authUrl: "",
  getStatusLabel() {
    return this.connected
      ? "LinkedIn Connected (Live)"
      : "LinkedIn Draft Mode (Not Connected)";
  },
  setAuthUrl(url) {
    this.authUrl = (url || "").trim();
  },
  async publishDraft({ text, sessionId, webhookUrl }) {
    const cleanText = (text || "").trim();
    if (!cleanText) {
      return { ok: false, mode: "empty", message: "Draft khali hai." };
    }
    if (!this.connected || !webhookUrl) {
      return {
        ok: false,
        mode: "draft_only",
        message: "LinkedIn abhi connected nahi hai. Draft local/export ke liye save hai."
      };
    }
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        user_message: `Approve and publish LinkedIn draft: ${cleanText}`,
        session_id: sessionId || "main"
      })
    });
    let data = {};
    try { data = await res.json(); } catch (_) {}
    return { ok: res.ok, mode: "sent_to_backend", data };
  }
};
