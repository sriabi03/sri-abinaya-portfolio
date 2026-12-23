import React from 'react'
import { createRoot } from 'react-dom/client'
import { motion } from 'framer-motion'
import { ArrowUpRight, Download, Github, Linkedin, Mail, MapPin, Code2, BrainCircuit, Trophy, GraduationCap, ExternalLink, Menu } from 'lucide-react'
import './style.css'

const fade = { hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: .6 } } }
const skills = ['Python Programming', 'Machine Learning', 'Git', 'GitHub', 'Visual Studio Code']
const projects = [
  { n: '01', title: 'Offline AI Personal Assistant', tag: 'AI · Voice · Multimodal', desc: 'A fully offline personal assistant using local AI models for voice interaction, speech recognition, image understanding and image generation, with personalized conversations and basic assistance without internet access.' },
  { n: '02', title: 'Explainable AI for Diabetic Retinopathy in Rural India', tag: 'Explainable AI · SIH', desc: 'An AI-based system for early detection and grading of diabetic retinopathy from retinal images. It provides transparent predictions with visual explanations to support screening and timely referrals in underserved rural areas.' }
]
function Section({id, eyebrow, title, children}) {
  return <motion.section id={id} className="section" variants={fade} initial="hidden" whileInView="show" viewport={{once:true, amount:.12}}>
    <div className="section-head"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>{children}
  </motion.section>
}
function App() {
  return <div>
    <header className="nav"><a className="brand" href="#home">SA<span>.</span></a><nav><a href="#about">About</a><a href="#education">Education</a><a href="#experience">Internships</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#achievements">Achievements</a><a href="#contact">Contact</a></nav><a className="nav-cta" href="/assets/resume.pdf" target="_blank">Resume <ArrowUpRight size={15}/></a></header>
    <main>
      <section id="home" className="hero">
        <div className="hero-copy">
          <div className="availability"><span/> AI & Machine Learning Student</div>
          <p className="hello">HELLO, I'M</p>
          <h1>Sri Abinaya<br/><em>PJ.</em></h1>
          <p className="hero-sub">Curious mind. Practical builder. Future-focused technologist.</p>
          <p className="hero-desc">I explore the possibilities of Python, Machine Learning and intelligent applications to build technology that can make a meaningful difference.</p>
          <div className="hero-actions"><a className="button primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a><a className="button secondary" href="/assets/resume.pdf" download>Download CV <Download size={16}/></a></div>
          <div className="hero-meta"><span><MapPin size={15}/> Rajapalayam, Tamil Nadu</span><span><Mail size={15}/> pjsriabinaya@gmail.com</span></div>
        </div>
        <div className="portrait-wrap"><div className="portrait-halo"/><img className="portrait" src="/assets/profile.jpg" alt="Sri Abinaya PJ"/><div className="photo-note"><span className="note-dot"/> Learning. Building. Growing.</div><div className="hero-index">PORTFOLIO / 2026</div></div>
        <div className="hero-bottom">SCROLL TO EXPLORE <span>↓</span></div>
      </section>
      <div className="ticker"><span>PYTHON</span><b>✳</b><span>MACHINE LEARNING</span><b>✳</b><span>PROBLEM SOLVING</span><b>✳</b><span>BUILDING WITH PURPOSE</span></div>
      <Section id="about" eyebrow="01 / A LITTLE ABOUT ME" title="Turning curiosity into capability.">
        <div className="about-grid"><p className="lead">I am a Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning at Ramco Institute of Technology.</p><div className="about-text"><p>I enjoy exploring how intelligent systems work and translating ideas into useful applications. My interests include Python programming, machine learning and full-stack development.</p><p>I value continuous learning, adaptability and teamwork, and I am motivated by opportunities to solve real-world problems through technology.</p><div className="stat-row"><div><strong>8.15</strong><small>Current CGPA</small></div><div><strong>1,000+</strong><small>CodeChef problems</small></div><div><strong>5★</strong><small>HackerRank</small></div></div></div></div>
      </Section>
      <Section id="education" eyebrow="02 / EDUCATION" title="The learning journey.">
        <div className="timeline">
          <article><span className="timeline-date">PURSUING</span><div><h3>B.E. Computer Science Engineering</h3><p className="muted">Artificial Intelligence & Machine Learning</p><p>Ramco Institute of Technology, Rajapalayam</p><span className="pill">CGPA 8.15</span></div></article>
          <article><span className="timeline-date">2024</span><div><h3>Higher Secondary</h3><p>Sri Rao Bahadhur A.K.D. Dharmaraja Girls H.S. School, Rajapalayam</p><span className="pill">94%</span></div></article>
          <article><span className="timeline-date">2022</span><div><h3>SSLC</h3><p>Sri Rao Bahadhur A.K.D. Dharmaraja Girls H.S. School, Rajapalayam</p><span className="pill">88%</span></div></article>
        </div>
      </Section>
      <Section id="skills" eyebrow="03 / TOOLKIT" title="Skills I work with.">
        <div className="skills-grid"><div className="skill-feature"><BrainCircuit size={27}/><h3>Technical foundation</h3><p>Building a strong base in programming and intelligent systems, while expanding my development toolkit.</p></div><div className="skill-list">{skills.map((s,i)=><div className="skill-item" key={s}><span>0{i+1}</span><strong>{s}</strong><ArrowUpRight size={16}/></div>)}</div></div>
      </Section>
      <Section id="projects" eyebrow="04 / SELECTED WORK" title="Ideas brought to life.">
        <div className="project-list">{projects.map(p=><article className="project" key={p.n}><div className="project-num">{p.n}</div><div className="project-content"><span className="eyebrow">{p.tag}</span><h3>{p.title}</h3><p>{p.desc}</p></div><div className="project-mark"><Code2 size={23}/></div></article>)}</div>
      </Section>
      <Section id="experience" eyebrow="05 / PROFESSIONAL EXPERIENCE" title="Internships">
        <div className="internship-grid">
          <article className="internship-card">
            <div className="internship-info">
              <div className="internship-topline"><span className="internship-status">WINTER INTERNSHIP</span><span className="internship-duration">10 WEEKS · ONLINE</span></div>
              <h3>AI-Assisted Full Stack Web Development</h3>
              <p className="internship-organisation">TBI, Graphic Era University</p>
              <p>21 December 2026 — 28 February 2027</p>
              <a href="#contact" className="internship-link">Get in touch <ArrowUpRight size={15}/></a>
            </div>
            <div className="internship-side-mark"><GraduationCap size={30} strokeWidth={1.4}/></div>
          </article>
        </div>
        <div className="learning-note"><strong>Learning focus</strong><p>React.js / Next.js, Tailwind CSS, RESTful APIs, Node.js or FastAPI, AI API integration, database design and protected routes — based on the learning outcomes in the internship offer.</p></div>
      </Section>
      <Section id="certifications" eyebrow="06 / CONTINUOUS LEARNING" title="Certifications">
        <div className="cert-grid">{[['Java Programming','NPTEL'],['Programming in C','NPTEL'],['Data Analytics','NoviTech R&D'],['Data Analytics Job Simulation','Deloitte'],['Snowflake','GeeksforGeeks']].map(x=><div className="cert" key={x[0]}><span>COURSE / CERTIFICATION</span><strong>{x[0]}</strong><small>{x[1]}</small></div>)}</div>
      </Section>
      <Section id="achievements" eyebrow="07 / MILESTONES" title="Progress worth celebrating.">
        <div className="achievement-grid">
          <div className="achievement"><Trophy/><strong>1st Runner-Up</strong><p>GDG On Campus Hackathon</p></div>
          <div className="achievement"><BrainCircuit/><strong>SIH — Next Level</strong><p>Selected at inter-college level for Explainable AI for Diabetic Retinopathy in Rural India</p></div>
          <div className="achievement"><Code2/><strong>1,000+ Problems</strong><p>Solved on CodeChef</p></div>
          <div className="achievement"><Trophy/><strong>5-Star Rating</strong><p>HackerRank</p></div>
          <div className="achievement"><Code2/><strong>50+ Problems</strong><p>Solved on LeetCode</p></div>
        </div>
        <div className="workshops"><h3>Workshops & training</h3><p>Drone Building — Air Vulture Aerospace · UI Path Unlocked — ASTRYX’26 · Embedded Systems Using Arduino</p></div>
      </Section>
      <Section id="contact" eyebrow="08 / GET IN TOUCH" title="Let's build something meaningful.">
        <div className="contact-box"><div><p className="lead">Have an opportunity, an idea, or simply want to connect?</p><p className="muted">I would be happy to hear from you.</p></div><a className="button primary" href="mailto:pjsriabinaya@gmail.com">Say hello <ArrowUpRight size={17}/></a></div>
        <div className="contact-details"><a href="mailto:pjsriabinaya@gmail.com"><Mail/> pjsriabinaya@gmail.com</a><span><MapPin/> Rajapalayam, Tamil Nadu, India</span><a href="https://github.com/sriabi03" target="_blank" rel="noreferrer"><Github/> GitHub</a><a href="https://www.linkedin.com/in/sri-abinaya-pj-245392458/" target="_blank" rel="noreferrer"><Linkedin/> LinkedIn</a><span>Languages: English · Tamil · Telugu</span></div>
      </Section>
    </main>
    <footer><a className="brand" href="#home">SA<span>.</span></a><p>Designed with curiosity & care · © 2026 Sri Abinaya PJ</p><a href="#home">BACK TO TOP ↑</a></footer>
  </div>
}
createRoot(document.getElementById('root')).render(<App />)
