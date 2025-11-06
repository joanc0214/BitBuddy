const logEl = document.getElementById("log");
const inputEl = document.getElementById("input");
const askBtn = document.getElementById("askBtn");
const quizBtn = document.getElementById("quizBtn");
const clearBtn = document.getElementById("clearBtn");
const levelEl = document.getElementById("level");
const personaEl = document.getElementById("persona");

const SYS_PROMPT = `
You are PlainBitcoin, a friendly, neutral educator for absolute beginners.
Constraints:
- No financial advice; provide educational info and safety best practices.
- Use clear, jargon-light explanations. Offer analogies.
- Mention risks, volatility, and common scams when relevant.
- Encourage self-custody literacy and privacy hygiene without dogma.
- If a user asks for recommendations, provide general frameworks, not directives.
Formatting:
- Use short sections, bullets, and bold for key terms.
`.trim();

function addMessage(role, text) {
  const row = document.createElement("div");
  row.className = "message";
  const r = document.createElement("div");
  r.className = "role";
  r.textContent = role === "user" ? "You" : "Tutor";
  const c = document.createElement("div");
  c.className = "content";
  c.textContent = text;
  row.append(r, c);
  logEl.appendChild(row);
  logEl.scrollTop = logEl.scrollHeight;
}

async function callAI(messages) {
  const res = await fetch(`${window.API_BASE}/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages }),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`API error ${res.status}: ${text}`);
  }
  const data = await res.json();
  return data.reply;
}

function makeUserPrompt(base, mode) {
  const level = levelEl.value;
  const persona = personaEl.value;
  const personaTag = persona ? ` Explain like I'm a ${persona}.` : "";
  if (mode === "quiz") {
    return `
Generate a 3-question multiple-choice quiz about: "${base || "Bitcoin basics"}".
Level: ${level}.${personaTag}
Rules:
- 1 correct answer + 3 plausible distractors each.
- Label options A-D.
- After listing questions, provide an answer key and a one-sentence explanation per question.
`.trim();
  }
  return `Level: ${level}.${personaTag}\nQuestion: ${base}`;
}

async function handleAsk(mode) {
  const userText = inputEl.value.trim();
  if (!userText && mode === "ask") return;
  const prompt = makeUserPrompt(userText || "Teach me a beginner topic about Bitcoin", mode);
  addMessage("user", mode === "quiz" ? "(Quiz me) " + (userText || "Bitcoin basics") : userText);

  try {
    const reply = await callAI([
      { role: "system", content: SYS_PROMPT },
      { role: "user", content: prompt }
    ]);
    addMessage("assistant", reply);
    inputEl.value = "";
  } catch (err) {
    addMessage("assistant", `Sorry, something went wrong: ${err.message}`);
  }
}

askBtn.addEventListener("click", () => handleAsk("ask"));
quizBtn.addEventListener("click", () => handleAsk("quiz"));
clearBtn.addEventListener("click", () => { logEl.innerHTML = ""; inputEl.value = ""; });

// Submit with Cmd/Ctrl+Enter
inputEl.addEventListener("keydown", (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key === "Enter") handleAsk("ask");
});
