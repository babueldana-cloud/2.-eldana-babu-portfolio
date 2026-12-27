import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  Code2, Database, Smartphone, Globe2, Terminal, GraduationCap, Award,
  Layers3, ExternalLink, Send, Sparkles, Cpu, GitBranch, BriefcaseBusiness,
  Braces, Server, Network, Package, Atom, Workflow, UserRound, Route, FolderKanban
} from "lucide-react";
import "./styles.css";

const projects = [
  {
    number: "01", name: "Agri-Insight Beacon",
    category: "AGRICULTURAL ADVISORY PLATFORM",
    description: "A digital agricultural advisory platform connecting farmers with relevant, expert-reviewed information.",
    stack: ["Flutter", "Dart", "Node.js", "TypeScript", "PostgreSQL", "Drizzle"],
    live: "https://agri-insight-beacon-web.onrender.com",
    github: "https://github.com/axel777-arch/INSA-PROJECT",
    visual: "agri", image: "/images/agri-insight-desktop.png", imageFit: "contain", label: "AGRI / INSIGHT", sub: "Expert agricultural advisory"
  },
  {
    number: "02", name: "ChatGPT Clone",
    category: "AI-POWERED WEB APPLICATION",
    description: "A conversational AI application built around an intuitive chat experience and persistent conversations.",
    stack: ["React", "Node.js", "API Integration"],
    live: "https://chatgpt-clone-frontend-production.up.railway.app",
    github: null, visual: "chat", image: "/images/chatgpt-clone.webp", imageFit: "cover", label: "CONVERSATION", sub: "Ask. Explore. Create."
  },
  {
    number: "03", name: "Evangadi Community Q&A Forum",
    category: "COLLABORATIVE WEB APPLICATION",
    description: "A community question-and-answer platform for sharing knowledge and helping people find answers.",
    stack: ["React", "JavaScript", "Node.js", "REST API"],
    live: "https://evangadi-forum-web.onrender.com",
    github: null, visual: "forum", image: "/images/evangadi-forum.webp", imageFit: "contain", label: "COMMUNITY / FORUM", sub: "Questions bring us together"
  },
  {
    number: "04", name: "Netflix Clone",
    category: "MOVIE DISCOVERY EXPERIENCE",
    description: "A responsive movie-browsing experience featuring dynamic content from a movie database API.",
    stack: ["React", "JavaScript", "API Integration"],
    live: "https://netflix-clone-production-0fabb259.up.railway.app/index.html",
    github: null, visual: "netflix", image: "/images/netflix-clone.webp", imageFit: "cover", label: "STREAM / DISCOVER", sub: "Find your next watch"
  },
  {
    number: "05", name: "Apple Clone",
    category: "RESPONSIVE PRODUCT SHOWCASE",
    description: "A responsive product-presentation website inspired by Apple's clean visual storytelling.",
    stack: ["HTML", "CSS", "JavaScript"],
    live: "https://babueldana-cloud.github.io/responsive-apple-clone/",
    github: "https://github.com/babueldana-cloud/responsive-apple-clone",
    visual: "apple", image: "/images/apple-clone.webp", imageFit: "contain", label: "AIRPODS PRO", sub: "A sound experience"
  }
];

const journey = [
  { date: "FOUNDATIONS", title: "Self-Directed Learning", text: "Started exploring programming through independent learning, online resources, and hands-on practice.", icon: Code2 },
  { date: "SIX-MONTH PROGRAM", title: "Evangadi Networks", text: "Earned a scholarship and completed an intensive Full-Stack Development program with Evangadi Networks.", icon: Layers3 },
  { date: "TECHNOLOGY TRAINING", title: "INSA Technology Talent Program", text: "Joined a competitive technology program and developed practical experience through collaborative projects.", icon: Cpu },
  { date: "CURRENTLY", title: "Addis Ababa University", text: "Studying Software Engineering while continuing to build practical web and mobile applications.", icon: GraduationCap },
  { date: "ALWAYS BUILDING", title: "Projects & Deployment", text: "Turning ideas into working applications, learning from real implementation, and sharing projects online.", icon: GitBranch }
];

const skills = [
  { title: "Programming Languages", icon: Braces, items: ["JavaScript", "TypeScript", "Dart", "Python"] },
  { title: "Frontend Development", icon: Atom, items: ["React", "HTML", "CSS"] },
  { title: "Backend Development", icon: Server, items: ["Node.js", "Express.js", "REST APIs"] },
  { title: "Mobile Development", icon: Smartphone, items: ["Flutter"] },
  { title: "Databases", icon: Database, items: ["PostgreSQL", "MySQL", "Drizzle ORM"] },
  { title: "Tools & Technologies", icon: Workflow, items: ["Git", "GitHub", "Docker"] }
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const onKeyDown = (event) => { if (event.key === "Escape") setMenuOpen(false); };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);
  const links = [["About", "#about"], ["Journey", "#journey"], ["Skills", "#skills"], ["Projects", "#projects"], ["Achievements", "#achievements"], ["Contact", "#contact"]];
  return <header className={`header ${scrolled ? "scrolled" : ""}`}>
    <a className="brand" href="#home" aria-label="Eldana Babu home" onClick={() => setMenuOpen(false)}>
      <span className="brand-avatar"><img src="/images/eldana-babu-avatar.webp" alt="Eldana Babu" /></span>
      <span>ELDANA BABU</span>
    </a>
    <nav id="primary-navigation" className={menuOpen ? "nav open" : "nav"} aria-label="Primary navigation">
      {links.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
    </nav>
    <a className="nav-cta" href="/Eldana_Babu_Resume.pdf" target="_blank" rel="noopener noreferrer">RESUME <ArrowUpRight size={15}/></a>
    <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen(value => !value)}>
      {menuOpen ? <X size={23}/> : <Menu size={23}/>}
    </button>
    {menuOpen && <button className="nav-backdrop" aria-label="Close navigation menu" onClick={() => setMenuOpen(false)} />}
  </header>;
}

function CodeVisual() {
  return (
    <div className="code-stage new-hero-stage">
      <div className="hero-image-glow" aria-hidden="true"></div>
      <img
        className="hero-workstation hero-workstation-3d"
        src="/images/hero-workstation-3d.png"
        alt="Three-dimensional developer workstation with a code editor, mobile app, and connected technology panels"
        fetchPriority="high"
      />
      <div className="hero-floating-label label-react">
        <span>⚛</span><div><b>React</b><small>Frontend</small></div>
      </div>
      <div className="hero-floating-label label-node">
        <span>⌘</span><div><b>Node.js</b><small>Backend</small></div>
      </div>
      <div className="hero-floating-label label-mobile">
        <span>◇</span><div><b>Flutter</b><small>Mobile</small></div>
      </div>
      <div className="hero-mantra"><span>IMAGINE.</span><span>BUILD.</span><span>TRANSFORM.</span></div>
    </div>
  );
}

function Hero() {
  const titles = ["Full-Stack Developer", "Web & Mobile Developer", "MERN Stack Developer", "Flutter Developer"];
  const [index, setIndex] = useState(0);
  const [typedTitle, setTypedTitle] = useState("");
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    const current = titles[index];
    let delay = deleting ? 48 : 92;
    if (!deleting && typedTitle === current) delay = 1450;
    if (deleting && typedTitle === "") delay = 260;
    const timer = window.setTimeout(() => {
      if (!deleting && typedTitle === current) setDeleting(true);
      else if (deleting && typedTitle === "") {
        setDeleting(false);
        setIndex(value => (value + 1) % titles.length);
      } else if (deleting) setTypedTitle(value => value.slice(0, -1));
      else setTypedTitle(current.slice(0, typedTitle.length + 1));
    }, delay);
    return () => window.clearTimeout(timer);
  }, [deleting, index, typedTitle]);

  return <section className="hero section-shell" id="home">
    <div className="hero-grid-bg"></div><div className="hero-glow glow-left"></div><div className="hero-glow glow-right"></div>
    <div className="hero-copy">
      <div className="hero-eyebrow"><span></span> FULL-STACK WEB &amp; MOBILE DEVELOPER</div>
      <h1 className="hero-title">HI, I'M<br/><span className="hero-name">ELDANA BABU</span></h1>
      <div className="role-row" aria-live="polite" aria-label={titles[index]}>
        <span className={`role-text role-${index}`}>{typedTitle}</span><span className="role-caret" aria-hidden="true"></span>
      </div>
      <p className="hero-intro">I turn ideas into functional web and mobile applications, combining thoughtful design with powerful technology.</p>
      <div className="hero-actions">
        <a className="button button-primary" href="#projects">Explore My Work <ArrowUpRight size={17}/></a>
        <a className="button button-ghost" href="#contact">Contact Me <ArrowRight size={16}/></a>
        <a className="button button-ghost" href="/Eldana_Babu_Resume.pdf" target="_blank" rel="noopener noreferrer">View Resume <ArrowUpRight size={16}/></a>
        
      </div>
      <div className="hero-footnote"><span className="available-dot"></span> OPEN TO OPPORTUNITIES &amp; COLLABORATION</div>
    </div>
    <div className="hero-art"><CodeVisual/></div>
    <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
  </section>;
}

function SectionHeading({ kicker, title, subtitle, number }) {
  return <div className="section-heading">
    <div className="heading-meta"><i></i>{kicker}</div>
    <h2>{title}</h2>
    {subtitle && <p>{subtitle}</p>}
  </div>;
}

function About() {
  return <section className="section about-section" id="about">
    <div className="container">
      <SectionHeading number="01" kicker="A LITTLE ABOUT ME" title={<>BEHIND THE <em>CODE</em></>} subtitle="The person, purpose, and curiosity behind every build."/>
      <div className="about-layout">
        <div className="portrait-panel">
          <div className="portrait-frame portrait-photo-frame">
            <img
              className="about-portrait"
              src="/images/eldana-babu-about.webp"
              alt="Eldana Babu, Full-Stack Web and Mobile Developer"
              loading="lazy"
            />
            <div className="portrait-photo-shade" aria-hidden="true"></div>
            <div className="portrait-caption"><span>ELDANA BABU</span><small>DEVELOPER / CREATOR</small></div>
            <div className="portrait-corner corner-one"></div><div className="portrait-corner corner-two"></div>
          </div>
          <div className="portrait-note"><Sparkles size={15}/> Curious by nature. Builder by choice.</div>
        </div>
        <div className="about-content">
          <div className="about-lead">I’m a <span>Full-Stack Web Developer</span> and Software Engineering student at Addis Ababa University.</div>
          <p>I build web and mobile applications from interface to backend, bringing together thoughtful user experiences, reliable server-side logic, and data-driven functionality. Through intensive training and hands-on projects, I’ve learned to approach problems with curiosity, work collaboratively, and keep improving by building.</p>
          <p>I’m especially interested in using technology to turn practical ideas into useful digital products.</p>
          <div className="capability-grid">
            <div><Code2/><b>Frontend</b><small>Interfaces & experiences</small></div>
            <div><Database/><b>Backend</b><small>Logic, APIs & data</small></div>
            <div><Smartphone/><b>Mobile</b><small>Cross-platform apps</small></div>
            <div><Layers3/><b>Full-Stack</b><small>End-to-end development</small></div>
          </div>
        </div>
      </div>
      <div className="about-stats">
        <div className="stats-note"><span>Learning through</span><em>building real things.</em><small>Every project adds a new skill, a new perspective, and a stronger foundation.</small></div>
      </div>
    </div>
  </section>;
}

function Journey() {
  return <section className="section journey-section" id="journey">
    <div className="container">
      <SectionHeading number="02" kicker="THE PATH SO FAR" title={<>MY DEVELOPMENT <em>JOURNEY</em></>} subtitle="A growing journey shaped by independent learning, focused training, and practical work."/>
      <div className="timeline">
        {journey.map((item, i) => { const Icon = item.icon; return <article className={`timeline-item ${i % 2 ? "right" : "left"}`} key={item.title}>
          <div className="timeline-node"><Icon size={17}/></div>
          <div className="timeline-card"><span className="timeline-date">{item.date}</span><h3>{item.title}</h3><p>{item.text}</p></div>
        </article>; })}
      </div>
    </div>
  </section>;
}

const skillGlyphs = {
  "JavaScript": Braces, "TypeScript": Code2, "Dart": Smartphone, "Python": Terminal,
  "React": Atom, "HTML": Globe2, "CSS": Layers3, "Node.js": Server,
  "Express.js": Network, "REST APIs": Workflow, "Flutter": Smartphone,
  "PostgreSQL": Database, "MySQL": Database, "Drizzle ORM": Layers3,
  "Git": GitBranch, "GitHub": Github, "Docker": Package
};

function Skills() {
  return <section className="section skills-section" id="skills">
    <div className="container">
      <SectionHeading number="03" kicker="TOOLS OF THE TRADE" title={<>TECHNICAL <em>EXPERTISE</em></>} subtitle="The technologies I use to design, develop, connect, and ship applications."/>
      <div className="skills-grid">
        {skills.map((group, i) => { const Icon = group.icon; return <article className="skill-card" key={group.title}>
          <div className="skill-card-top"><span className="skill-icon"><Icon size={24}/></span></div>
          <h3>{group.title}</h3>
          <div className="skill-tags">{group.items.map(item => { const Glyph = skillGlyphs[item] || Code2; return <span className={`tech-tag tech-${item.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} key={item}><Glyph size={17} aria-hidden="true"/>{item}</span>; })}</div>
        </article>; })}
      </div>
      <div className="skills-foot"><span className="pulse-dot"></span> Always learning. Always expanding the toolkit.</div>
    </div>
  </section>;
}

function ProjectVisual({ project }) {
  return <div className={`project-visual ${project.visual}`}>
    <img className="project-visual-backdrop" src={project.image} alt="" aria-hidden="true" loading="lazy" />
    <img className="project-visual-main" src={project.image} alt={`${project.name} project screenshot`} loading="lazy" />
    <div className="visual-bottom"><span>{project.sub}</span><span>↗</span></div>
  </div>;
}

function Projects() {
  return <section className="section projects-section" id="projects">
    <div className="container">
      <SectionHeading number="04" kicker="SELECTED WORK" title={<>IDEAS INTO <em>APPLICATIONS</em></>} subtitle="A selection of projects where I’ve put learning into practice."/>
      <div className="projects-grid">
        {projects.map(project => <article className="project-card" key={project.name}>
          <a className="project-main-link" href={project.live} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} live website`}>
            <div className="project-image-wrap"><ProjectVisual project={project}/><div className="project-overlay"><span>VIEW LIVE PROJECT <ArrowUpRight size={18}/></span></div></div>
            <div className="project-info">
              <div className="project-meta"><span>{project.category}</span></div>
              <h3>{project.name}<ArrowUpRight className="project-arrow" size={18}/></h3>
              <p>{project.description}</p>
            </div>
          </a>
          <div className="project-card-bottom"><div className="project-stack">{project.stack.map(t => <span key={t}>{t}</span>)}</div>
            {project.github && <a className="repo-link" href={project.github} target="_blank" rel="noreferrer" aria-label={`GitHub repository for ${project.name}`} onClick={e => e.stopPropagation()}><Github size={17}/></a>}
          </div>
        </article>)}
      </div>
      <div className="projects-more"><span>THE WORK CONTINUES BEYOND THESE PROJECTS</span><a href="https://github.com/babueldana-cloud?tab=projects" target="_blank" rel="noreferrer">Explore more on GitHub <ArrowUpRight size={16}/></a></div>
    </div>
  </section>;
}

function MoreProjects() {
  return <section className="more-projects-section">
    <div className="container more-projects-inner">
      <div><div className="heading-meta"><i></i> MORE EXPERIMENTS</div><h2>MORE BUILDS<br/><em>MORE IDEAS</em></h2></div>
      <div className="more-projects-copy"><p>Beyond the featured projects, I’ve continued exploring ideas and strengthening my skills through independent builds and practical experiments, including:</p><div className="mini-projects"><span><Smartphone size={19}/> Flutter Weather App</span><span><BriefcaseBusiness size={19}/> E-commerce Applications</span></div></div>
    </div>
  </section>;
}

function Achievements() {
  const items = [
    { icon: GraduationCap, big: "1 / 788", title: "High-School Academic Excellence", text: "Ranked 1st among 788 students through outstanding academic performance." },
    { icon: GraduationCap, big: "TOP SCORER", title: "National Examination", text: "Achieved top-scorer recognition in the national examination." },
    { icon: GraduationCap, big: "1 / 60", title: "Evangadi Scholarship", text: "Earned a scholarship through a competitive selection process." },
    { icon: GraduationCap, big: "1 / 2,400", title: "INSA Program Selection", text: "Selected through a competitive program selection process." },
    { icon: Layers3, big: "6 MONTHS", title: "Full-Stack Development", text: "Completed an intensive, project-focused development program." },
    { icon: Layers3, big: "10+ PROJECTS", title: "Independent Project Building", text: "Built more than 10 additional projects to strengthen practical development skills." }
  ];
  return <section className="section achievements-section" id="achievements">
    <div className="container">
      <SectionHeading number="06" kicker="MILESTONES & RECOGNITION" title={<>PROGRESS WORTH <em>SHARING</em></>} subtitle="A few milestones that reflect commitment, growth, and hard work."/>
      <div className="achievement-grid">{items.map((item, i) => { const Icon = item.icon; return <article className="achievement-card" key={item.title}>
        <div className="achievement-top"><Icon size={25}/></div><strong>{item.big}</strong><h3>{item.title}</h3><p>{item.text}</p>
      </article>; })}</div>
    </div>
  </section>;
}

function NetworkVisual() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let w, h, points = [], raf, mouse = { x: -1000, y: -1000 };
    const resize = () => {
      const rect = canvas.getBoundingClientRect(); const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width; h = rect.height; canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      points = Array.from({ length: Math.max(24, Math.floor(w / 18)) }, (_, i) => ({ x: Math.random() * w, y: Math.random() * h, ox: Math.random() * w, oy: Math.random() * h, phase: Math.random() * Math.PI * 2, r: i % 7 === 0 ? 3 : 1.7 }));
    };
    const move = e => { const r = canvas.getBoundingClientRect(); mouse = { x: e.clientX - r.left, y: e.clientY - r.top }; };
    const leave = () => mouse = { x: -1000, y: -1000 };
    const draw = t => {
      ctx.clearRect(0, 0, w, h);
      points.forEach((p, i) => {
        const dx = mouse.x - p.x, dy = mouse.y - p.y, dist = Math.hypot(dx, dy);
        const influence = Math.max(0, 1 - dist / 150);
        const x = p.ox + Math.sin(t * .00045 + p.phase) * 9 + (dist < 150 ? -dx * influence * .08 : 0);
        const y = p.oy + Math.cos(t * .0004 + p.phase) * 9 + (dist < 150 ? -dy * influence * .08 : 0);
        p.x = x; p.y = y;
        for (let j = i + 1; j < points.length; j++) {
          const q = points[j], d = Math.hypot(x - q.x, y - q.y);
          if (d < 115) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(q.x, q.y); ctx.strokeStyle = `rgba(83,145,255,${(1 - d / 115) * .28})`; ctx.lineWidth = .7; ctx.stroke(); }
        }
        ctx.beginPath(); ctx.arc(x, y, p.r + influence * 1.4, 0, Math.PI * 2); ctx.fillStyle = i % 5 === 0 ? "rgba(125,111,255,.9)" : "rgba(82,185,255,.8)"; ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    resize(); window.addEventListener("resize", resize); canvas.addEventListener("mousemove", move); canvas.addEventListener("mouseleave", leave); raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); canvas.removeEventListener("mousemove", move); canvas.removeEventListener("mouseleave", leave); };
  }, []);
  return <div className="network-visual contact-visual"><canvas ref={canvasRef}/><img className="contact-3d-art" src="/images/contact-connection-3d.svg" alt="Three-dimensional glowing envelope and connected message panels" loading="lazy"/><div className="contact-visual-copy"><b>LET'S CONNECT</b><small>Good ideas start with a conversation.</small></div></div>;
}

function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const submit = e => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:babueldana@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  };
  return <section className="section contact-section" id="contact">
    <div className="container">
      <SectionHeading number="07" kicker="HAVE SOMETHING IN MIND?" title={<>LET'S BUILD SOMETHING <em>TOGETHER</em></>} subtitle="Have a project idea, opportunity, or collaboration in mind? I'd love to hear from you."/>
      <div className="contact-layout">
        <div className="contact-form-wrap"><div className="form-heading"><span>SEND A MESSAGE</span><h3>Start a conversation.</h3></div>
          <form onSubmit={submit}>
            <label>Your name<input required value={form.name} onChange={e => setForm({...form, name:e.target.value})} placeholder="What should I call you?"/></label>
            <label>Email address<input required type="email" value={form.email} onChange={e => setForm({...form, email:e.target.value})} placeholder="you@example.com"/></label>
            <label>Your message<textarea required rows="4" value={form.message} onChange={e => setForm({...form, message:e.target.value})} placeholder="Tell me a little about it..."/></label>
            <button className="button button-primary submit-button" type="submit">Send Message <Send size={16}/></button>
            {sent && <small className="form-note">Your email app should open with the message ready to send.</small>}
          </form>
        </div>
        <div className="contact-side"><div className="contact-links"><span className="contact-kicker">FIND ME ONLINE</span>
          <a href="mailto:babueldana@gmail.com"><span><Mail size={17}/> EMAIL</span><b>babueldana@gmail.com <ArrowUpRight size={15}/></b></a>
          <a href="https://www.linkedin.com/in/eldana-babu-bb073639a/" target="_blank" rel="noreferrer"><span><Linkedin size={17}/> LINKEDIN</span><b>Connect professionally <ArrowUpRight size={15}/></b></a>
          <a href="https://github.com/babueldana-cloud?tab=projects" target="_blank" rel="noreferrer"><span><Github size={17}/> GITHUB</span><b>Explore my repositories <ArrowUpRight size={15}/></b></a>
        </div><NetworkVisual/></div>
      </div>
    </div>
  </section>;
}

function Footer() {
  return <footer className="footer"><div className="container footer-inner"><span className="footer-note">DESIGNED WITH INTENTION. BUILT WITH CURIOSITY.</span><div className="footer-bottom"><span>© {new Date().getFullYear()} Eldana Babu. All rights reserved.</span><a href="#home">BACK TO TOP ↑</a></div></div></footer>;
}


function MobileDock() {
  const links = [
    ["About", "#about", UserRound], ["Journey", "#journey", Route],
    ["Skills", "#skills", Code2], ["Projects", "#projects", FolderKanban],
    ["Contact", "#contact", Mail]
  ];
  const [active, setActive] = useState("#about");
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 180);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    const sections = links.map(([, href]) => document.querySelector(href)).filter(Boolean);
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a,b) => b.intersectionRatio-a.intersectionRatio)[0];
      if (visible) setActive(`#${visible.target.id}`);
    }, { rootMargin: "-28% 0px -52% 0px", threshold: [0, .15, .35, .6] });
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  return <nav className={`mobile-dock ${visible ? "visible" : ""}`} aria-label="Quick section navigation">
    {links.map(([label, href, Icon]) => <a key={href} href={href} className={active === href ? "active" : ""} aria-current={active === href ? "location" : undefined}>
      <Icon size={20} strokeWidth={2.1}/><span>{label}</span>
    </a>)}
  </nav>;
}

function App() {
  return <><Header/><main><Hero/><About/><Journey/><Skills/><Projects/><MoreProjects/><Achievements/><Contact/></main><Footer/><MobileDock/></>;
}

createRoot(document.getElementById("root")).render(<React.StrictMode><App/></React.StrictMode>);
