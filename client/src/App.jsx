import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Download, ExternalLink, Send, Bot, User, X, MessageCircle, Github, Linkedin, Code2, Server, Database, ShieldCheck } from 'lucide-react';
import { askChatbot, getPortfolio, sendContactMessage } from './api.js';

const fallbackData = {
  profile: {
    name: 'Fahimul Arefin',
    title: 'Fullstack Developer',
    tagline: 'I build exceptional digital experiences with a focus on user-centered design and performance optimization.',
    email: 'arefinshowrav2000@gmail.com',
    phone: '(+880) 1984941436',
    location: 'Mirpur-1216, Dhaka, Bangladesh',
    availability: 'Available for hire',
    summary: [
      'Passionate Software Developer with 3+ years of experience creating engaging and user-friendly software and web applications.',
      'Specialized in software development, database management, software testing, debugging, REST API development, and modern frontend/backend technologies.'
    ],
    education: []
  },
  skills: [],
  projects: [],
  certificates: []
};

function Navbar() {
  const links = ['Home', 'About', 'Projects', 'Experience', 'Certificates', 'Contact'];
  return (
    <header className="navbar">
      <a href="#home" className="brand">Fahimul<span>.</span></a>
      <nav>
        {links.map((link) => <a key={link} href={`#${link.toLowerCase()}`}>{link}</a>)}
      </nav>
      <a className="resume-btn" href="#contact">Hire Me</a>
    </header>
  );
}

function Hero({ profile }) {
  return (
    <section id="home" className="hero section">
      <div className="hero-content">
        <motion.p className="eyebrow" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>Hello, I'm</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>{profile.name}</motion.h1>
        <motion.h2 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>{profile.title}</motion.h2>
        <p className="hero-text">{profile.tagline}</p>
        <div className="hero-actions">
          <a href="#projects" className="primary-btn">View Projects</a>
          <a href="#contact" className="secondary-btn">Contact Me</a>
        </div>
        <div className="hero-stats">
          <div><strong>3+</strong><span>Years Experience</span></div>
          <div><strong>4+</strong><span>Major Projects</span></div>
          <div><strong>MERN</strong><span>Core Stack</span></div>
        </div>
      </div>
      <motion.div className="hero-card" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.25 }}>
        <div className="portrait-ring">
          <div className="portrait">FA</div>
        </div>
        <h3>{profile.name}</h3>
        <p>{profile.title}</p>
        <span className="availability">{profile.availability}</span>
      </motion.div>
    </section>
  );
}

function About({ profile }) {
  return (
    <section id="about" className="section about-grid">
      <div>
        <p className="section-kicker">About Me</p>
        <h2>Building reliable, scalable, and user-friendly software</h2>
        {profile.summary.map((text, index) => <p key={index} className="muted">{text}</p>)}
        <div className="contact-pills">
          <span><Mail size={16} />{profile.email}</span>
          <span><MapPin size={16} />{profile.location}</span>
        </div>
      </div>
      <div className="feature-grid">
        <div className="feature-card"><Code2 /><h3>Frontend</h3><p>React, TypeScript, responsive UI, and clean component architecture.</p></div>
        <div className="feature-card"><Server /><h3>Backend</h3><p>Node.js, Express, REST API, authentication, and business logic.</p></div>
        <div className="feature-card"><Database /><h3>Database</h3><p>MongoDB, MySQL, PostgreSQL, Firebase, and Supabase.</p></div>
        <div className="feature-card"><ShieldCheck /><h3>Quality</h3><p>Testing, debugging, performance, and maintainable code practices.</p></div>
      </div>
    </section>
  );
}

function Skills({ skills }) {
  return (
    <section className="section" id="skills">
      <p className="section-kicker">Skills & Expertise</p>
      <h2>Technologies and tools I work with</h2>
      <div className="skills-grid">
        {skills.map((skill) => (
          <div className="skill" key={skill.name}>
            <div className="skill-top"><span>{skill.name}</span><strong>{skill.level}%</strong></div>
            <div className="bar"><span style={{ width: `${skill.level}%` }} /></div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Projects({ projects }) {
  const filters = useMemo(() => ['All', ...Array.from(new Set(projects.flatMap((p) => p.tags || [])))], [projects]);
  const [active, setActive] = useState('All');
  const visible = active === 'All' ? projects : projects.filter((project) => project.tags?.includes(active));

  return (
    <section id="projects" className="section">
      <p className="section-kicker">My Projects</p>
      <h2>Selected work and practical software systems</h2>
      <div className="filters">
        {filters.map((filter) => <button key={filter} className={active === filter ? 'active' : ''} onClick={() => setActive(filter)}>{filter}</button>)}
      </div>
      <div className="projects-grid">
        {visible.map((project) => (
          <article className="project-card" key={project.title}>
            {project.featured && <span className="featured">Featured</span>}
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            <button className="text-link">View Case Study <ExternalLink size={15} /></button>
          </article>
        ))}
      </div>
    </section>
  );
}

function Experience({ profile }) {
  return (
    <section id="experience" className="section timeline-section">
      <p className="section-kicker">Experience & Education</p>
      <h2>My professional journey and academic background</h2>
      <div className="timeline-grid">
        <div className="timeline-card">
          <h3>Work Experience</h3>
          <div className="timeline-item"><span /> <div><strong>Software / Web Application Developer</strong><p>Focused on frontend, backend, REST API, database management, testing, and debugging.</p></div></div>
        </div>
        <div className="timeline-card">
          <h3>Education</h3>
          {profile.education.map((item) => (
            <div className="timeline-item" key={item.degree}><span /> <div><strong>{item.degree}</strong><p>{item.institution}</p><small>{item.period}</small></div></div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Certificates({ certificates }) {
  return (
    <section id="certificates" className="section">
      <p className="section-kicker">Certifications</p>
      <h2>Professional certifications and achievements</h2>
      <div className="cert-grid">
        {certificates.map((cert) => (
          <div className="cert-card" key={cert.title}>
            <span>{cert.issuer}</span>
            <h3>{cert.title}</h3>
            {cert.year && <small>{cert.year}</small>}
            <p>{cert.description}</p>
            <button className="text-link">Verify Certificate <ExternalLink size={15} /></button>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact({ profile }) {
  const [form, setForm] = useState({ name: '', email: '', subject: 'Project Inquiry', message: '' });
  const [status, setStatus] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus('Sending...');
    try {
      await sendContactMessage(form);
      setStatus('Message sent successfully. Thank you!');
      setForm({ name: '', email: '', subject: 'Project Inquiry', message: '' });
    } catch (error) {
      setStatus(error.message);
    }
  }

  return (
    <section id="contact" className="section contact-grid">
      <div>
        <p className="section-kicker">Get In Touch</p>
        <h2>Interested in working together? Let’s talk.</h2>
        <div className="contact-card"><Mail /> <div><strong>Email</strong><p>{profile.email}</p></div></div>
        <div className="contact-card"><Phone /> <div><strong>Phone</strong><p>{profile.phone}</p></div></div>
        <div className="contact-card"><MapPin /> <div><strong>Location</strong><p>{profile.location}</p></div></div>
        <div className="social-row"><a href="#"><Github /></a><a href="#"><Linkedin /></a></div>
      </div>
      <form className="contact-form" onSubmit={handleSubmit}>
        <label>Your Name *<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" required /></label>
        <label>Your Email *<input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="yourmail@gmail.com" required /></label>
        <label>Subject *<input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} required /></label>
        <label>Message *<textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Hello, I'd like to talk about..." required /></label>
        <button className="primary-btn" type="submit"><Send size={18} /> Send Message</button>
        {status && <p className="form-status">{status}</p>}
      </form>
    </section>
  );
}

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Hi! Ask me about Fahimul’s projects, skills, education, certificates, or contact information.' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  async function sendMessage(event) {
    event.preventDefault();
    const text = input.trim();
    if (!text) return;
    setMessages((prev) => [...prev, { role: 'user', text }]);
    setInput('');
    setLoading(true);
    try {
      const data = await askChatbot(text);
      setMessages((prev) => [...prev, { role: 'bot', text: data.reply }]);
    } catch (error) {
      setMessages((prev) => [...prev, { role: 'bot', text: 'Sorry, I could not connect to the chatbot server right now.' }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="chatbot-wrap">
      {open && (
        <div className="chat-window">
          <div className="chat-header"><div><Bot /> <strong>Portfolio Chatbot</strong></div><button onClick={() => setOpen(false)}><X /></button></div>
          <div className="chat-body">
            {messages.map((message, index) => (
              <div className={`chat-msg ${message.role}`} key={`${message.role}-${index}`}>
                {message.role === 'bot' ? <Bot size={16} /> : <User size={16} />}
                <p>{message.text}</p>
              </div>
            ))}
            {loading && <div className="chat-msg bot"><Bot size={16} /><p>Typing...</p></div>}
          </div>
          <form className="chat-input" onSubmit={sendMessage}>
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about Fahimul..." />
            <button><Send size={16} /></button>
          </form>
        </div>
      )}
      <button className="chat-toggle" onClick={() => setOpen(!open)}><MessageCircle /></button>
    </div>
  );
}

function Footer({ profile }) {
  return (
    <footer className="footer">
      <div><h3>Portfolio</h3><p>Creating elegant solutions for complex problems with clean and efficient code.</p></div>
      <div><h4>Quick Links</h4><a href="#home">Home</a><a href="#about">About</a><a href="#projects">Projects</a><a href="#experience">Experience</a><a href="#contact">Contact</a></div>
      <div><h4>Contact Info</h4><p>{profile.email}</p><p>{profile.phone}</p><p>{profile.location}</p></div>
      <p className="copyright">© 2026 {profile.name}. All rights reserved.</p>
    </footer>
  );
}

export default function App() {
  const [data, setData] = useState(fallbackData);

  useEffect(() => {
    getPortfolio().then(setData).catch(() => setData(fallbackData));
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero profile={data.profile} />
        <About profile={data.profile} />
        <Skills skills={data.skills} />
        <Projects projects={data.projects} />
        <Experience profile={data.profile} />
        <Certificates certificates={data.certificates} />
        <Contact profile={data.profile} />
      </main>
      <Footer profile={data.profile} />
      <Chatbot />
    </>
  );
}
