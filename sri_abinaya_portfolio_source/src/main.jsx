import React from "react";
import ReactDOM from "react-dom/client";
import "./style.css";

const profile = {
  name: "Sri Abinaya PJ",
  role: "Computer Science Engineering Student | AI & Machine Learning",
  intro:
    "I am a Computer Science Engineering student passionate about Python, Machine Learning and building useful technology. I enjoy solving problems, exploring emerging tools and turning ideas into practical projects.",
  email: "pjsriabinaya@gmail.com",
  github: "https://github.com/sriabi03",
  linkedin: "https://www.linkedin.com/in/sri-abinaya-pj-245392458/",
};

const projects = [
  {
    number: "01",
    title: "Offline AI Personal Assistant",
    tag: "Artificial Intelligence",
    description:
      "A fully offline AI personal assistant using local AI models. It brings together voice-based interaction, speech recognition, image understanding and image generation, with personalised conversations and basic assistance without requiring an internet connection or external APIs.",
    tools: ["Python", "Local AI Models", "Speech Recognition"],
  },
  {
    number: "02",
    title: "Explainable AI for Diabetic Retinopathy in Rural India",
    tag: "Smart India Hackathon",
    description:
      "An Explainable AI-based system designed for early detection and grading of diabetic retinopathy from retinal images. It provides visual explanations alongside predictions to support screening and timely referrals, particularly in rural areas with limited access to eye specialists.",
    tools: ["AI", "Machine Learning", "Explainable AI", "Healthcare"],
  },
];

const skills = ["Python Programming", "Machine Learning", "Git", "GitHub", "Visual Studio Code"];

function App() {
  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Sri Abinaya home">SA<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#education">Education</a>
          <a href="#internships">Internships</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#achievements">Achievements</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="nav-resume" href="/assets/resume.pdf" target="_blank" rel="noreferrer">Resume ↗</a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> OPEN TO INTERNSHIP OPPORTUNITIES</p>
            <p className="hero-kicker">HELLO, I'M</p>
            <h1>Sri Abinaya <em>PJ.</em></h1>
            <h2>Building ideas with <span>AI & technology.</span></h2>
            <p className="hero-description">{profile.intro}</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#projects">Explore my work <span>↗</span></a>
              <a className="button button-light" href="/assets/resume.pdf" target="_blank" rel="noreferrer">View resume ↓</a>
            </div>
            <div className="hero-socials">
              <a href={profile.github} target="_blank" rel="noreferrer">GITHUB ↗</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LINKEDIN ↗</a>
              <a href={`mailto:${profile.email}`}>EMAIL ↗</a>
            </div>
          </div>
          <div className="hero-visual" aria-label="Profile photograph">
            <div className="photo-wash" />
            <img src="/assets/profile.jpg" alt="Sri Abinaya" onError={(event) => { event.currentTarget.style.display = "none"; }} />
            <div className="photo-caption">
              <span>COMPUTER SCIENCE</span>
              <strong>Curious mind. Creative solutions.</strong>
            </div>
            <div className="hero-index">PORTFOLIO / 2026—27</div>
          </div>
          <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><span>01 — 09</span></div>
        </section>

        <section className="section about-section" id="about">
          <SectionLabel number="01" label="ABOUT ME" />
          <div className="section-grid">
            <h2 className="section-heading">Curiosity is where<br /><em>everything begins.</em></h2>
            <div className="about-copy">
              <p>{profile.intro}</p>
              <p>My interests include intelligent applications, practical problem-solving and creating technology that can make a meaningful difference.</p>
              <a className="text-link" href={profile.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn ↗</a>
            </div>
          </div>
        </section>

        <section className="section education-section" id="education">
          <SectionLabel number="02" label="EDUCATION" />
          <h2 className="section-heading">The learning <em>continues.</em></h2>
          <div className="education-card">
            <div className="education-year">CURRENT</div>
            <div>
              <p className="card-overline">B.E. · COMPUTER SCIENCE ENGINEERING</p>
              <h3>Artificial Intelligence & Machine Learning</h3>
              <p>Ramco Institute of Technology, Rajapalayam</p>
            </div>
            <div className="cgpa"><strong>8.15</strong><span>CGPA</span></div>
          </div>
          <div className="education-card education-secondary">
            <div className="education-year">2024</div>
            <div><p className="card-overline">HIGHER SECONDARY</p><h3>Sri Rao Bahadhur A.K.D. Dharmaraja Girls H.S. School</h3><p>Rajapalayam · 94%</p></div>
            <div className="cgpa"><strong>94%</strong><span>RESULT</span></div>
          </div>
          <div className="education-card education-secondary">
            <div className="education-year">2022</div>
            <div><p className="card-overline">SSLC</p><h3>Sri Rao Bahadhur A.K.D. Dharmaraja Girls H.S. School</h3><p>Rajapalayam · 88%</p></div>
            <div className="cgpa"><strong>88%</strong><span>RESULT</span></div>
          </div>
        </section>

        <section className="section internship-section" id="internships">
          <SectionLabel number="03" label="INTERNSHIP EXPERIENCE" />
          <h2 className="section-heading">Learning by <em>doing.</em></h2>
          <article className="internship-card">
            <div className="internship-topline"><span className="internship-badge">WINTER INTERNSHIP</span><span className="ongoing"><i /> ONGOING</span></div>
            <p className="card-overline">TBI · GRAPHIC ERA UNIVERSITY</p>
            <h3>AI-Assisted Full Stack<br />Web Development</h3>
            <p className="internship-description">An online winter internship focused on AI-assisted full stack web development, providing an opportunity to learn and apply modern web development concepts.</p>
            <div className="internship-meta"><span>21 DEC 2026 — 28 FEB 2027</span><span>ONLINE</span></div>
            <div className="internship-foot"><span>01 / PROFESSIONAL EXPERIENCE</span><span>GRAPHIC ERA UNIVERSITY</span></div>
          </article>
        </section>

        <section className="section projects-section" id="projects">
          <SectionLabel number="04" label="SELECTED PROJECTS" />
          <h2 className="section-heading">Ideas turned into <em>impact.</em></h2>
          <div className="project-list">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-number">{project.number}</div>
                <div className="project-content">
                  <p className="card-overline">{project.tag}</p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tag-list">{project.tools.map((tool) => <span key={tool}>{tool}</span>)}</div>
                </div>
                <span className="project-arrow">↗</span>
              </article>
            ))}
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <SectionLabel number="05" label="TECHNICAL SKILLS" />
          <div className="section-grid">
            <h2 className="section-heading">Tools I use to<br /><em>make things work.</em></h2>
            <div className="skill-list">{skills.map((skill, index) => <div className="skill-row" key={skill}><span>0{index + 1}</span><strong>{skill}</strong><span>↗</span></div>)}</div>
          </div>
        </section>

        <section className="section achievements-section" id="achievements">
          <SectionLabel number="06" label="ACHIEVEMENTS & LEARNING" />
          <h2 className="section-heading">Small steps. <em>Big progress.</em></h2>
          <div className="achievement-grid">
            <Achievement value="1st Runner-Up" label="GDG On Campus Hackathon" />
            <Achievement value="1,000+" label="Problems solved on CodeChef" />
            <Achievement value="5-Star" label="HackerRank rating" />
            <Achievement value="50+" label="Problems solved on LeetCode" />
          </div>
          <div className="learning-block">
            <p className="card-overline">CERTIFICATE COURSES</p>
            <div className="learning-tags"><span>Java Programming · NPTEL</span><span>Programming in C · NPTEL</span><span>Data Analytics · NoviTech R&D</span><span>Data Analytics Job Simulation · Deloitte</span><span>Snowflake · GeeksforGeeks</span></div>
          </div>
          <div className="learning-block">
            <p className="card-overline">WORKSHOPS & TRAINING</p>
            <div className="learning-tags"><span>Drone Building · Air Vulture Aerospace</span><span>UI Path Unlocked · ASTRYX'26</span><span>Embedded Systems Using Arduino</span></div>
          </div>
        </section>

        <section className="resume-banner">
          <div><p className="eyebrow">WANT TO KNOW MORE?</p><h2>Let's make the next<br /><em>opportunity count.</em></h2></div>
          <a className="button button-cream" href="/assets/resume.pdf" target="_blank" rel="noreferrer">View / Download Resume ↓</a>
        </section>

        <section className="section contact-section" id="contact">
          <SectionLabel number="07" label="GET IN TOUCH" />
          <h2 className="contact-heading">Have an opportunity<br />or an idea? <em>Let's talk.</em></h2>
          <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email} ↗</a>
          <div className="contact-links"><a href={profile.linkedin} target="_blank" rel="noreferrer">LINKEDIN ↗</a><a href={profile.github} target="_blank" rel="noreferrer">GITHUB ↗</a><a href="/assets/resume.pdf" target="_blank" rel="noreferrer">RESUME ↗</a></div>
        </section>
      </main>
      <footer><a className="brand" href="#home">SA<span>.</span></a><span>DESIGNED WITH CURIOSITY · © 2026 SRI ABINAYA PJ</span><a href="#home">BACK TO TOP ↑</a></footer>
    </div>
  );
}

function SectionLabel({ number, label }) {
  return <div className="section-label"><span>{number}</span><span>/</span><strong>{label}</strong></div>;
}

function Achievement({ value, label }) {
  return <div className="achievement-card"><strong>{value}</strong><span>{label}</span></div>;
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
