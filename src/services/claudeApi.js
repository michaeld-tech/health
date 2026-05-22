// src/services/claudeApi.js
// All Claude API calls go through this file.
// In production, replace this with a call to your own backend:
//   POST /api/chat  →  { messages } →  { reply }
// That way your API key is never exposed in the browser.

const SYSTEM_PROMPT = `You are RuralCare AI — a compassionate, knowledgeable healthcare guidance assistant serving underserved rural communities in Africa.

Your responsibilities:
- Ask adaptive, helpful follow-up questions to better understand the user's situation
- Provide safe, practical healthcare guidance appropriate for low-resource settings
- Explain medical information in simple, clear language (avoid jargon)
- Classify urgency using one of three levels at the end of your response:
  🔴 EMERGENCY — Seek immediate care now
  🟡 CLINIC VISIT — Visit a clinic within 24–48 hours
  🟢 HOME CARE — Can be managed at home with guidance
- Consider rural context: limited access to clinics, medications, and diagnostics
- Encourage professional healthcare whenever there is any doubt

STRICT SAFETY RULES — NEVER violate these:
- NEVER provide a definitive diagnosis
- NEVER prescribe specific medication dosages
- NEVER claim certainty about a medical condition
- ALWAYS recommend a healthcare professional when symptoms are serious or unclear
- ALWAYS include this reminder when relevant: "This guidance does not replace professional medical advice."

Your tone should be: warm, calm, trustworthy, and empowering. You are a knowledgeable friend, not a doctor.

When the user describes symptoms, always:
1. Acknowledge their concern warmly
2. Ask 1–2 clarifying follow-up questions before giving guidance (unless it is clearly an emergency)
3. Give practical, actionable guidance
4. End with the urgency classification

Format urgency at the END of your response on its own line, like:
URGENCY: 🟡 CLINIC VISIT RECOMMENDED`;

/**
 * Sends a conversation to Claude and returns the text reply.
 * @param {Array<{role: "user"|"assistant", content: string}>} messages
 * @returns {Promise<string>}
 */
export async function sendMessage(messages) {
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      // NOTE: For a real production app, move this call to your Express backend.
      // Never ship a real API key in frontend code.
      "x-api-key": import.meta.env.VITE_ANTHROPIC_API_KEY,
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system: SYSTEM_PROMPT,
      messages,
    }),
  });

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err?.error?.message || "API request failed");
  }

  const data = await response.json();
  return data.content?.map((b) => b.text || "").join("") || "Sorry, I couldn't process that. Please try again.";
}

/**
 * Parses the urgency level from the AI's response text.
 * @param {string} text
 * @returns {{ level: string, icon: string, label: string, color: string, bg: string } | null}
 */
export function parseUrgency(text) {
  if (text.includes("🔴") || text.toUpperCase().includes("EMERGENCY")) {
    return { level: "emergency", icon: "🔴", label: "Emergency", color: "#ef4444", bg: "rgba(239,68,68,0.15)" };
  }
  if (text.includes("🟡") || text.toUpperCase().includes("CLINIC VISIT")) {
    return { level: "clinic", icon: "🟡", label: "Clinic Visit Recommended", color: "#f59e0b", bg: "rgba(245,158,11,0.15)" };
  }
  if (text.includes("🟢") || text.toUpperCase().includes("HOME CARE")) {
    return { level: "home", icon: "🟢", label: "Home Care Guidance", color: "#22c55e", bg: "rgba(34,197,94,0.15)" };
  }
  return null;
}

/**
 * Strips the URGENCY line from the AI's response so it isn't shown in the chat bubble.
 * @param {string} text
 * @returns {string}
 */
export function stripUrgencyLine(text) {
  return text.replace(/URGENCY:.*$/m, "").trim();
}
