# 🤖 AI Resume Builder

A fully local, zero-cost AI-powered resume builder using **OpenRouter** + **Meta Llama 3 (8B)** via a simple Node.js/Express backend.

Fill in your details → AI enhances everything → Download a polished PDF in the exact two-column professional template format.

---

## ✨ Features

- **Two-column resume layout** — left sidebar (initials, contact, skills, languages) + right main (name, summary, experience, education, accomplishments, projects)
- **AI-enhanced content** — Llama 3 rewrites your raw notes into professional bullet points and summaries
- **All fields supported** — personal info, LinkedIn, skills, experience, education, languages, projects, accomplishments
- **One-click PDF download** — clean A4 PDF via html2pdf.js
- **100% local backend** — no cloud hosting, no monthly fees
- **Free AI model** — uses `meta-llama/llama-3-8b-instruct` (free tier on OpenRouter)

---

## 🚀 Quick Start

### 1. Prerequisites
- [Node.js](https://nodejs.org) v16 or higher
- A free [OpenRouter](https://openrouter.ai) account + API key

### 2. Clone the repo
```bash
git clone https://github.com/yashkhadasare-beep/resume-builder.git
cd resume-builder
```

### 3. Set up environment
```bash
cp .env.example .env
```
Edit `.env` and paste your OpenRouter API key:
```
OPENROUTER_API_KEY=sk-or-v1-...
PORT=3000
```

### 4. Run (one command)
```bash
bash start.sh
```

Or manually:
```bash
npm install
node server/index.js
```

### 5. Open browser
```
http://localhost:3000
```

---

## 📁 Project Structure

```
resume-builder/
├── public/
│   └── index.html        ← Full frontend (form + live preview + PDF)
├── server/
│   └── index.js          ← Express server (proxies OpenRouter API)
├── .env                  ← Your API key (never committed)
├── .env.example          ← Template for .env
├── .gitignore
├── package.json
├── start.sh              ← One-command launcher
└── README.md
```

---

## 🔑 Getting an OpenRouter API Key

1. Go to [openrouter.ai](https://openrouter.ai) and sign up (free)
2. Navigate to **Keys** → **Create Key**
3. Copy the key (starts with `sk-or-v1-...`)
4. Paste it into your `.env` file

The `meta-llama/llama-3-8b-instruct` model used here is **free** with no usage costs.

---

## 🛡️ Security Notes

- Your API key lives in `.env` which is in `.gitignore` — it will never be committed to GitHub
- The backend proxies all AI calls so the key is never exposed to the browser
- Only runs locally — no external hosting required

---

## 📄 Resume Template

The output matches a clean, professional two-column format:

| Left Sidebar | Right Main |
|---|---|
| Initials badge | Full name (large) |
| Location, Phone, Email | Professional Summary |
| LinkedIn | Work Experience (bullet points) |
| Skills | Education & Training |
| Languages (with bars) | Accomplishments |
| | Projects |

---

## 🤝 Contributing

PRs welcome! Open an issue for bugs or feature requests.

---

**Built with:** Node.js · Express · OpenRouter · Meta Llama 3 · html2pdf.js
