# 💬 BitBuddy — Your Beginner-Friendly AI Bitcoin Tutor

**BitBuddy** is an interactive web app that helps newcomers understand Bitcoin in plain language using AI.
It explains key concepts like wallets, self-custody, seed phrases, and transaction fees — with built-in safety
tips and short quizzes for learning reinforcement.

🧩 Built by [Joan Chan](https://github.com/joanc0214)  

---

## 🪙 Overview

**Goal:** Make Bitcoin knowledge accessible, trustworthy, and easy to learn — especially for people who feel intimidated by technical jargon or misinformation.

**How it works:**
- Users type a question (e.g. *"What’s a seed phrase?"* or *"How do Bitcoin fees work?"*)
- BitBuddy calls a lightweight AI model via a Cloudflare Worker
- The AI replies with friendly, clear, and accurate explanations
- A **Quiz Mode** helps users test their understanding with AI-generated multiple-choice questions

---

## 🧰 Tech Stack

| Layer | Technology | Purpose |
|-------|-------------|----------|
| **Frontend** | HTML, CSS, JavaScript | Static UI hosted on GitHub Pages |
| **AI Backend** | Cloudflare Worker + OpenAI API | Secure proxy for chat completions |
| **Model** | GPT-4o-mini | Generates educational answers & quizzes |
| **Hosting** | GitHub Pages | Publicly accessible static site |
| **Version Control** | Git + GitHub | Open-source project management |

---

## ⚙️ Setup & Deployment

### 🏗️ 1. Clone the repo
```bash
git clone https://github.com/joanc0214/bitbuddy.git
cd bitbuddy