import { profile, skills, projects, certificates } from '../data/profileData.js';

function normalize(text = '') {
  return text.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
}

function includesAny(message, terms) {
  return terms.some((term) => message.includes(term));
}

export function askChatbot(req, res) {
  const rawQuestion = req.body?.message || '';
  const question = normalize(rawQuestion);

  if (!question) {
    return res.status(400).json({ reply: 'Please type a question first.' });
  }

  let reply = '';

  if (includesAny(question, ['email', 'contact', 'phone', 'location', 'hire', 'available'])) {
    reply = `${profile.name} is ${profile.availability}. You can contact him at ${profile.email}, phone ${profile.phone}. Location: ${profile.location}.`;
  } else if (includesAny(question, ['skill', 'technology', 'tech stack', 'tools', 'language'])) {
    const topSkills = skills.slice(0, 8).map((skill) => `${skill.name} (${skill.level}%)`).join(', ');
    reply = `Fahimul works with ${topSkills}, and also has experience with databases, APIs, cloud/developer tools, and UI/UX design.`;
  } else if (includesAny(question, ['project', 'work', 'portfolio', 'built', 'food', 'pong', 'task', 'news'])) {
    reply = `Key projects include ${projects.map((project) => project.title).join(', ')}. Food-Swift is a MERN food-delivery platform, Pong-Game is a Java Swing game, Task Management App uses Node/Express/MongoDB/JWT, and The-Daily-News is a React/TypeScript frontend.`;
  } else if (includesAny(question, ['education', 'degree', 'university', 'aiub', 'bsc', 'college'])) {
    reply = profile.education.map((item) => `${item.degree} — ${item.institution} (${item.period})`).join(' | ');
  } else if (includesAny(question, ['certificate', 'certification', 'meta', 'ibm'])) {
    reply = `Certifications: ${certificates.map((cert) => `${cert.title}${cert.year ? ` (${cert.year})` : ''} by ${cert.issuer}`).join(', ')}.`;
  } else if (includesAny(question, ['about', 'who', 'summary', 'experience'])) {
    reply = `${profile.name} is a ${profile.title}. ${profile.summary.join(' ')}`;
  } else {
    reply = `I can answer questions about Fahimul Arefin's skills, projects, education, certificates, availability, and contact information. Try asking: “What projects has Fahimul built?” or “How can I contact him?”`;
  }

  return res.json({ reply });
}
