import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Lenis from "lenis";
import { ArrowUpRight, ChevronDown, Copy, Crosshair, Github, Linkedin, Mail, Menu, X } from "lucide-react";
import "@/App.css";

const initialContent = {
  contact: { github: "[ADD YOUR GITHUB URL]", linkedin: "[ADD YOUR LINKEDIN URL]", email: "[ADD YOUR EMAIL]" },
  missions: [
    { title: "ML INTERNSHIP // LAUNCHED GLOBAL", text: "Machine Learning Intern at LaunchED Global, June 2025 – July 2025.", meta: "INTERNSHIP / JUNE–JULY 2025" },
    { title: "EXPECTED CTC PREDICTION", text: "A machine learning project focused on predicting expected CTC from available input features.", meta: "PROJECT / MACHINE LEARNING" },
    { title: "DATA QUEST // 03", text: "Add your next experience, internship, or role here.", meta: "EXPERIENCE / EDIT ME" },
    { title: "BUILDER MODE // 04", text: "Built and deployed an interactive AI-assisted portfolio on Embarko, turning a creative concept into a live application..", meta: "ACHIEVEMENT / EDIT ME" },
  ],
};


const projects = [
  {
    id: "01",
    title: "IBM HR ANALYTICS",
    tag: "COMPLETED",
    desc: "Analyzed employee data to explore workforce patterns, attrition and factors associated with employee turnover.",
    tools: "Python · Pandas · Power BI",
    outcome: "Exploratory analysis of 1,470 employee records across 35 columns."
  },
  {
    id: "02",
    title: "CUSTOMER CHURN PREDICTION",
    tag: "COMPLETED",
    desc: "Built machine learning models to identify customers at risk of leaving a service and evaluated their predictive performance.",
    tools: "Python · Machine Learning · SQL",
    outcome: "Random Forest and SVM models achieved an ROC-AUC of approximately 0.83."
  },
  {
    id: "03",
    title: "HOUSE PRICE PREDICTION",
    tag: "COMPLETED",
    desc: "Developed a regression model to estimate house prices using property-related features and location information.",
    tools: "Python · NumPy · Scikit-learn",
    outcome: "Tuned Random Forest model achieved an R² score of approximately 0.671."
  },
  {
    id: "04",
    title: "MOVIE RECOMMENDATION SYSTEM",
    tag: "COMPLETED",
    desc: "Built a content-based movie recommendation system using similarity between movie features.",
    tools: "Python · Pandas · Scikit-learn",
    outcome: "Used cosine similarity to generate recommendations from a dataset of 4,809 movies."
  },
];


const skills = ["PYTHON", "SQL", "EXCEL", "PANDAS", "NUMPY", "POWER BI", "TABLEAU", "MACHINE LEARNING"];
const skillLabels = { PYTHON: "PROGRAMMING", SQL: "DATABASES", EXCEL: "SPREADSHEETS", PANDAS: "DATA WRANGLING", NUMPY: "NUMERICAL TOOLS", "POWER BI": "BI / DASHBOARDS", TABLEAU: "BI / DASHBOARDS", "MACHINE LEARNING": "PREDICTIVE ANALYTICS" };

const reveal = { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } } };

function SectionLabel({ number, title }) {
  return <div className="section-label" data-testid={`section-label-${number}`}><span>/{number}</span><span>{title}</span><i /></div>;
}

function App() {
  const [content, setContent] = useState(() => {
    const saved = JSON.parse(localStorage.getItem("deb-portfolio-2026") || "null");
    const savedProjects = saved?.projects || projects;
    const upgradedProjects = projects.map((defaults, index) => {
      const savedProject = savedProjects[index] || {};
      return {
        ...defaults,
        ...savedProject,
        tag: defaults.tag,
        desc: savedProject.desc && !savedProject.desc.includes("Explore the patterns") && !savedProject.desc.includes("Turn customer behaviour") && !savedProject.desc.includes("Map the variables") && !savedProject.desc.includes("Build a smarter route") ? savedProject.desc : defaults.desc,
        outcome: savedProject.outcome && !savedProject.outcome.includes("portfolio-ready case study slot") ? savedProject.outcome : defaults.outcome,
      };
    });
    return { ...initialContent, ...saved, projects: upgradedProjects };
  });
  const [started, setStarted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [editing, setEditing] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    let raf;
    const loop = (time) => { lenis.raf(time); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); };
  }, []);

  useEffect(() => { localStorage.setItem("deb-portfolio-2026", JSON.stringify(content)); }, [content]);

  const updateMission = (index, key, value) => setContent((current) => ({ ...current, missions: current.missions.map((mission, i) => i === index ? { ...mission, [key]: value } : mission) }));
  const updateProject = (id, key, value) => setContent((current) => ({ ...current, projects: current.projects.map((project) => project.id === id ? { ...project, [key]: value } : project) }));
  const updateContact = (key, value) => setContent((current) => ({ ...current, contact: { ...current.contact, [key]: value } }));
  const scrollTo = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); };
  const copyEmail = async () => {
    let copiedSuccessfully = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(content.contact.email);
        copiedSuccessfully = true;
      }
    } catch (error) {
      copiedSuccessfully = false;
    }
    if (!copiedSuccessfully) {
      const fallback = document.createElement("textarea");
      fallback.value = content.contact.email;
      fallback.setAttribute("readonly", "");
      fallback.style.position = "fixed";
      fallback.style.opacity = "0";
      document.body.appendChild(fallback);
      fallback.select();
      try { copiedSuccessfully = document.execCommand("copy"); } catch (error) { copiedSuccessfully = false; }
      document.body.removeChild(fallback);
    }
    setCopied(copiedSuccessfully ? "COPIED" : "SELECT EMAIL");
    setTimeout(() => setCopied(false), 1800);
  };
  const navItems = useMemo(() => [["01", "ABOUT", "about"], ["02", "SKILLS", "skills"], ["03", "PROJECTS", "projects"], ["04", "MISSIONS", "missions"], ["05", "CONTACT", "contact"]], []);
  const activeProject = selectedProject ? content.projects.find((project) => project.id === selectedProject.id) || selectedProject : null;

  return (
    <main className="site-shell" data-testid="portfolio-page">
      <div className="grain" aria-hidden="true" /><div className="scanlines" aria-hidden="true" />
      <header className="topbar" data-testid="portfolio-navigation">
        <button className="brand-mark" onClick={() => scrollTo("hero")} data-testid="brand-home-button"><span>DD</span><small>PORTFOLIO.EXE</small></button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Main navigation">
          {navItems.map(([num, label, id]) => <button key={id} onClick={() => scrollTo(id)} data-testid={`nav-${id}-button`}><span>{num}</span>{label}</button>)}
        </nav>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" data-testid="mobile-menu-button">{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <section className="hero" id="hero" data-testid="hero-section">
        <div className="hero-grid" aria-hidden="true"><span /><span /><span /><span /><span /><span /></div>
        <div className="hero-orbit orbit-one" aria-hidden="true" /><div className="hero-orbit orbit-two" aria-hidden="true" />
        <div className="hero-content">
          <motion.p className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }} data-testid="hero-eyebrow">INSERT COIN <span>•</span> PORTFOLIO / 2026</motion.p>
          <div className="hero-title-mask"><motion.h1 initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ delay: 0.38, duration: 0.9, ease: [0.16, 1, 0.3, 1] }} data-testid="hero-title">PLAYER <em>01</em><br /><strong>DEBANJAN<br />DAS</strong></motion.h1></div>
          <motion.div className="hero-bottom" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}>
            <p data-testid="hero-description">ANALYTICS-DRIVEN<br />PROBLEM SOLVER<br /><span>BASED IN INDIA</span></p>
            <div className="start-wrap"><button className="start-button" onClick={() => { setStarted(true); setTimeout(() => { setStarted(false); scrollTo("projects"); }, 1050); }} data-testid="press-start-button"><span className="button-arrow">↳</span> PRESS START</button><small>CLICK TO BEGIN / ↓</small></div>
            <div className="hero-stats" data-testid="hero-stats"><span>01 <i /> DATA</span><span>02 <i /> DESIGN</span><span>03 <i /> DRIVE</span></div>
          </motion.div>
        </div>
        <div className="hero-scroll" data-testid="hero-scroll-indicator">SCROLL TO EXPLORE <ChevronDown size={15} /></div>
        {started && <motion.div className="mission-overlay" initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} transition={{ duration: .75 }} data-testid="mission-intro"><span>MISSION SELECT</span><strong>LOADING PLAYER PROFILE...</strong><i>READY_</i></motion.div>}
      </section>

      <div className="marquee" aria-label="Portfolio disciplines" data-testid="editorial-marquee"><span>DATA / DESIGN / DISCOVERY / DATA / DESIGN / DISCOVERY / </span></div>

      <motion.section className="section about-section" id="about" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .2 }} data-testid="about-section">
        <SectionLabel number="01" title="PLAYER PROFILE" /><div className="about-layout"><div className="about-copy"><h2>CURIOUS BY<br /><span>DEFAULT.</span></h2><p data-testid="about-description">I’m an aspiring Data Analyst and Data Science enthusiast, building a foundation in analytics while looking for the next problem worth solving.</p><p className="muted" data-testid="about-note">// PERSONAL BIO — EDIT THIS TEXT WHEN YOU’RE READY</p></div><div className="profile-card" data-testid="education-card"><div className="card-corner">[ A1 ]</div><div className="avatar-symbol">DD</div><div><small>EDUCATION / CURRENT LEVEL</small><h3>NIT DURGAPUR</h3><p>Chemical Engineering</p></div><div className="card-index">01<span>PROFILE</span></div></div></div>
      </motion.section>

      <section className="section skills-section" id="skills" data-testid="skills-section"><SectionLabel number="02" title="POWER-UPS" /><div className="skills-heading"><h2>TOOLS OF<br /><span>THE TRADE.</span></h2><p>Eight ways to make the signal<br />louder than the noise.</p></div><div className="skills-grid">{skills.map((skill, index) => <motion.div className="skill-card" key={skill} initial={{ opacity: 0, scale: .9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: index * .06 }} data-testid={`skill-${skill.toLowerCase().replaceAll(" ", "-")}`}><span className="skill-number">0{index + 1}</span><div className="power-icon"><Crosshair size={18} /></div><h3>{skill}</h3><span className="skill-status">{skillLabels[skill]}</span></motion.div>)}</div></section>

      <section className="section projects-section" id="projects" data-testid="projects-section"><SectionLabel number="03" title="MISSION SELECT" /><div className="projects-intro"><h2>SELECT YOUR<br /><span>LEVEL.</span></h2><p>Choose a case study to<br />inspect the thinking inside.</p></div><div className="project-list">{content.projects.map((project) => <motion.button className="project-row" key={project.id} onClick={() => setSelectedProject(project)} whileHover={{ x: 8 }} data-testid={`project-${project.id}-button`}><span className="project-no">{project.id}</span><span className="project-name"><small>{project.tag}</small><strong>{project.title}</strong></span><span className="project-tools">{project.tools}</span><ArrowUpRight className="project-arrow" /></motion.button>)}</div></section>

      <section className="section missions-section" id="missions" data-testid="missions-section"><SectionLabel number="04" title="COMPLETED MISSIONS" /><div className="missions-head"><h2>LOG YOUR<br /><span>PROGRESS.</span></h2><button className={editing ? "edit-toggle active" : "edit-toggle"} onClick={() => setEditing(!editing)} data-testid="edit-content-button">{editing ? "DONE EDITING" : "EDIT CONTENT"}</button></div><div className="missions-grid">{content.missions.map((mission, index) => <motion.article className="mission-card" key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .1 }} data-testid={`mission-card-${index + 1}`}><div className="mission-top"><span className="checkmark">✓</span><span>MISSION COMPLETE</span></div>{editing ? <><input value={mission.title} onChange={(e) => updateMission(index, "title", e.target.value)} data-testid={`mission-${index + 1}-title-input`} /><textarea value={mission.text} onChange={(e) => updateMission(index, "text", e.target.value)} data-testid={`mission-${index + 1}-text-input`} /></> : <><h3 data-testid={`mission-${index + 1}-title`}>{mission.title}</h3><p data-testid={`mission-${index + 1}-text`}>{mission.text}</p></>}<small data-testid={`mission-${index + 1}-meta`}>{mission.meta}</small></motion.article>)}</div></section>

      <section className="section contact-section" id="contact" data-testid="contact-section"><SectionLabel number="05" title="GAME OVER? NEVER." /><div className="contact-layout"><div><h2>LET’S MAKE<br /><span>THE NEXT MOVE.</span></h2><p>Have a role, a problem, or just a good question?<br />The line is open.</p></div><div className="contact-links"><div className="edit-hint">{editing ? "EDIT MODE / UPDATE LINKS BELOW" : "CONNECT / OPEN CHANNEL"}</div>{[["github", Github, "GITHUB"], ["linkedin", Linkedin, "LINKEDIN"], ["email", Mail, "EMAIL"]].map(([key, Icon, label]) => { const placeholder = content.contact[key].startsWith("["); return <div className="contact-row" key={key} data-testid={`contact-${key}-row`}><Icon size={18} /><div>{editing ? <input value={content.contact[key]} onChange={(e) => updateContact(key, e.target.value)} data-testid={`contact-${key}-input`} /> : <a href={placeholder ? "#contact" : key === "email" ? `mailto:${content.contact[key]}` : `https://${content.contact[key]}`} target={!placeholder && key !== "email" ? "_blank" : undefined} rel="noreferrer" data-testid={`contact-${key}-link`}>{content.contact[key]}</a>}<small>{label}</small></div>{key === "email" ? <button onClick={copyEmail} className="copy-button" data-testid="copy-email-button"><Copy size={15} /> {copied || "COPY"}</button> : <ArrowUpRight size={16} />}</div>; })}</div></div></section>

      <footer className="footer" data-testid="portfolio-footer"><span>© 2026 DEBANJAN DAS</span><span>BUILT WITH CURIOSITY <b>✦</b></span><button onClick={() => scrollTo("hero")} data-testid="back-to-top-button">BACK TO TOP ↑</button></footer>

      <AnimatePresence>{activeProject && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedProject(null)} data-testid="project-detail-backdrop"><motion.div className="project-modal" initial={{ y: 35, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" data-testid="project-detail-panel"><button className="modal-close" onClick={() => setSelectedProject(null)} aria-label="Close project detail" data-testid="close-project-detail-button"><X /></button><small>LEVEL {activeProject.id} / {activeProject.tag}</small>{editing ? <><input className="project-title-input" value={activeProject.title} onChange={(e) => updateProject(activeProject.id, "title", e.target.value)} data-testid="project-title-input" /><input className="project-status-input" value={activeProject.tag} onChange={(e) => updateProject(activeProject.id, "tag", e.target.value)} data-testid="project-status-input" /></> : <h2>{activeProject.title}</h2>}<div className="modal-rule" />{editing ? <textarea className="project-description-input" value={activeProject.desc} onChange={(e) => updateProject(activeProject.id, "desc", e.target.value)} data-testid="project-description-input" /> : <p>{activeProject.desc}</p>}<div className="modal-grid"><div><small>STACK</small><strong>{activeProject.tools}</strong></div><div><small>PROJECT STATUS</small>{editing ? <textarea className="project-outcome-input" value={activeProject.outcome} onChange={(e) => updateProject(activeProject.id, "outcome", e.target.value)} data-testid="project-outcome-input" /> : <strong>{activeProject.outcome}</strong>}</div></div><button className="modal-action" onClick={() => setSelectedProject(null)} data-testid="close-project-action-button">RETURN TO SELECT <span>↗</span></button></motion.div></motion.div>}</AnimatePresence>
    </main>
  );
}

export default App;