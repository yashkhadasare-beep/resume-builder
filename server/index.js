require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const API_KEY = process.env.OPENROUTER_API_KEY;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// ── AI proxy endpoint ──────────────────────────────────────────────────────────
app.post('/api/generate', async (req, res) => {
  const { userData } = req.body;

  if (!userData) {
    return res.status(400).json({ error: 'Missing userData' });
  }

  const {
    personal = {},
    skills = [],
    experience = [],
    education = [],
    languages = [],
    projects = [],
    accomplishments = [],
    linkedin = ''
  } = userData;

  const prompt = `You are an expert professional resume writer with 15 years of experience crafting ATS-optimized, impactful resumes.

Given the raw user data below, generate a COMPLETE, polished, professional resume. Use ALL the information provided — do not skip any section. Enhance bullet points to be action-oriented and quantified where possible.

=== RAW USER DATA ===
Full Name: ${personal.fullName || ''}
Email: ${personal.email || ''}
Phone: ${personal.phone || ''}
Location: ${personal.location || ''}
LinkedIn: ${linkedin || personal.linkedin || ''}
Field / Job Target: ${personal.field || ''}

PROFESSIONAL SUMMARY (raw):
${personal.summary || 'Not provided'}

SKILLS:
${skills.length ? skills.join(', ') : 'Not provided'}

WORK EXPERIENCE:
${experience.length ? experience.map(e =>
  `- ${e.title} at ${e.company} (${e.start || 'N/A'} to ${e.end || 'Present'})
   Description: ${e.desc || 'Not provided'}`
).join('\n') : 'Not provided'}

EDUCATION:
${education.length ? education.map(e =>
  `- ${e.degree} | ${e.school} | ${e.year || 'N/A'} | Grade: ${e.grade || 'N/A'}`
).join('\n') : 'Not provided'}

LANGUAGES:
${languages.length ? languages.map(l => `${l.name} (${l.proficiency})`).join(', ') : 'Not provided'}

PROJECTS:
${projects.length ? projects.map((p, i) => `${i + 1}. Title: ${p.title || ''} | ${p.desc || ''}`).join('\n') : 'Not provided'}

ACCOMPLISHMENTS / CERTIFICATIONS:
${accomplishments.length ? accomplishments.join('\n') : 'Not provided'}

=== INSTRUCTIONS ===
Return ONLY a valid JSON object (absolutely no markdown, no code fences, no explanation text outside JSON):

{
  "summary": "A 3-4 sentence professional summary that is compelling and tailored to their field",
  "skills": ["skill1", "skill2", ...],
  "experience": [
    {
      "title": "Job Title",
      "company": "Company Name",
      "start": "Month Year",
      "end": "Month Year or Present",
      "bullets": [
        "Action-verb led bullet point with impact/result",
        "Another strong bullet point",
        "Third bullet point"
      ]
    }
  ],
  "education": [
    {
      "degree": "Degree Name",
      "field": "Field of Study",
      "school": "School Name",
      "year": "Year",
      "grade": "Grade/GPA if provided"
    }
  ],
  "languages": [
    { "name": "Language", "proficiency": "Level" }
  ],
  "projects": [
    { "title": "Project Title", "desc": "Enhanced project description showing impact and skills used" }
  ],
  "accomplishments": ["accomplishment 1", "accomplishment 2"]
}`;

  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`,
        'HTTP-Referer': 'http://localhost:3000',
        'X-Title': 'AI Resume Builder'
      },
      body: JSON.stringify({
        model: 'meta-llama/llama-3-8b-instruct',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 2500,
        temperature: 0.65
      })
    });

    if (!response.ok) {
      const errBody = await response.json();
      console.error('OpenRouter error:', errBody);
      return res.status(502).json({ error: errBody?.error?.message || 'OpenRouter API error' });
    }

    const data = await response.json();
    let content = data.choices?.[0]?.message?.content || '';

    // Strip markdown fences if model added them
    content = content
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/\s*```$/i, '')
      .trim();

    // Extract JSON object if extra text present
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (jsonMatch) content = jsonMatch[0];

    const enhanced = JSON.parse(content);
    return res.json({ enhanced });

  } catch (err) {
    console.error('Server error:', err.message);
    return res.status(500).json({ error: err.message });
  }
});

// Fallback — serve frontend for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

app.listen(PORT, () => {
  console.log(`\n✅ Resume Builder running at http://localhost:${PORT}\n`);
});
