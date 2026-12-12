import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { animate, inView, scroll, stagger } from "motion";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import portrait from "./assets/hero-cutout.webp";
import dot from "./assets/status-dot.svg";
import resume from "./CV/Matheesha CV.pdf";
import { projects, socials, type Project } from "./portfolio";

const navigation = ["About", "Work", "Experience", "Toolbox", "Contact"];
const skills = ["TypeScript", "React", "Node.js", "PostgreSQL", "Prisma", "Java", "Python"];
const facts = {
  Now: "Software Engineer Intern at Sala Enterprises, since July 2026",
  Studying: "BSc Computer Software Engineering, University of Bedfordshire",
  Focus: "Back-end engineering, API design, databases and system design",
};
const toolbox = {
  Languages: ["TypeScript", "JavaScript", "Java", "Python", "PHP"],
  "Back-end": ["Node.js", "Express", "REST APIs", "WebSockets"],
  Data: ["PostgreSQL", "Prisma", "MySQL", "Cloudflare D1 & R2"],
  "Apps & tools": ["React", "Electron", "Android", "Git"],
};
const timeline = {
  Work: [
    ["Jul 2026 — now", "Software Engineer Intern", "Sala Enterprises · Colombo · Full-time, on-site",
      "Web and API development."],
  ],
  Education: [
    ["Sep 2026 — 2027", "BSc Computer Software Engineering", "University of Bedfordshire · in progress"],
    ["Jun 2024 — Jun 2026", "Higher National Diploma in IT", "SLIIT City UNI"],
    ["Jul 2023 — Jun 2024", "Foundation degree in IT", "SLIIT City UNI"],
  ],
};
const statement = "I like the parts of software nobody sees — the APIs, the data, the logic that keeps everything running. Right now I build them as an intern at Sala Enterprises.";
const email = "pathiranamatheesha@gmail.com";

function Letters({ text }: { text: string }) {
  return <span aria-hidden="true">{Array.from(text, (letter, index) =>
    <span className={letter === "." ? "letter accent" : "letter"} style={{ "--i": index } as CSSProperties} key={index}>{letter === " " ? "\u00a0" : letter}</span>
  )}</span>;
}

function SectionHeading({ title, label }: { title: string; label: string }) {
  return <header className="section-heading">
    <h2 aria-label={title} data-reveal="letters"><Letters text={title} /></h2>
    <p className="section-label" data-reveal="label">{label}</p>
  </header>;
}

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const { title, subtitle, description, tags, href, image, mockup, action, detailImage } = project;
  const preview = image && <img className={mockup ? "mockup" : "screenshot"} src={image} alt={project.alt} loading="lazy" />;
  return <article className={image ? "project" : "project compact"}>
    <span className="number" data-reveal="rise">{String(index + 1).padStart(2, "0")}</span>
    <div className="project-copy" data-reveal="group">
      <h3>{title}</h3>
      <p className="subtitle">{subtitle}</p>
      <p className="description">{description}</p>
      {tags && <ul className="tags" aria-label="Technologies">{tags.map(tag => <li key={tag}>{tag}</li>)}</ul>}
      {href ? <a className="text-link" href={href} target="_blank" rel="noreferrer">{action}</a> : action && <p className="status">{action}</p>}
    </div>
    {preview && <div className="thumbnail" data-reveal="image">
      {detailImage || href
        ? <a href={detailImage || href} target="_blank" rel="noreferrer" aria-label={detailImage ? "View Cloudflared Tunnel GUI Settings screenshot" : "View " + title}>{preview}<span className="view-hint">{detailImage ? "View settings ↗" : "View ↗"}</span></a>
        : preview}
    </div>}
  </article>;
}

function ContactForm() {
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    setSending(true);
    setResult("");
    try {
      const response = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      if (!response.ok || !(await response.json()).success) throw new Error("Submission failed");
      form.reset();
      setResult("Message sent. Thank you for getting in touch.");
    } catch {
      setResult("Couldn’t send your message. Please try again or use the email link.");
    } finally {
      setSending(false);
    }
  }
  // method and action keep the message out of the URL when the script has not loaded.
  return <form method="post" action="https://api.web3forms.com/submit" onSubmit={submit} data-reveal="group" aria-label="Contact Matheesha">
    <input type="hidden" name="access_key" value="8c5c51b8-c5ed-4046-8c61-604f75ef6e66" />
    <input name="name" autoComplete="name" aria-label="Your name" placeholder="Your name" required />
    <input name="email" type="email" autoComplete="email" aria-label="Email" placeholder="Email" required />
    <textarea name="message" aria-label="How can I help?" placeholder="How can I help?" required />
    <button className="pill send" type="submit" disabled={sending}>{sending ? "Sending…" : <>Send message <span>→</span></>}</button>
    <p role="status">{result}</p>
  </form>;
}

function usePageMotion() {
  const [reduced, setReduced] = useState(() => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(preference.matches);
    preference.addEventListener("change", update);
    update();
    return () => preference.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({ autoRaf: true, duration: 1.1 });
    const active = new Set<ReturnType<typeof animate>>();
    const stopReveal = inView("[data-reveal]", element => {
      const type = element.getAttribute("data-reveal");
      const targets = type === "group" ? Array.from(element.children)
        : type === "letters" ? Array.from(element.querySelectorAll(".letter")) : element;
      const frames = type === "image" ? { opacity: [0, 1], scale: [1.15, 1] }
        : type === "label" ? { opacity: [0, 1], x: [-24, 0] }
        : type === "headline" ? { opacity: [0, 1], y: [60, 0], filter: ["blur(8px)", "blur(0px)"] }
        : { opacity: [0, 1], y: [type === "letters" ? "90%" : "24px", "0px"] };
      const reveal = animate(targets, frames, { duration: type === "image" ? 1.2 : 0.8, delay: stagger(type === "letters" ? 0.04 : 0.12), ease: [0.16, 1, 0.3, 1] });
      active.add(reveal);
      reveal.then(() => active.delete(reveal));
    });
    const about = document.querySelector<HTMLElement>(".statement")!;
    const words = Array.from(about.querySelectorAll("span"));
    const stopScroll = scroll(progress => {
      words.forEach((word, index) => {
        word.style.opacity = String(0.12 + 0.88 * Math.min(1, Math.max(0, progress * (words.length + 3) - index) / 4));
      });
    }, { target: about, offset: ["start 95%", "end 68%"] });
    return () => {
      lenis.destroy();
      stopReveal();
      stopScroll();
      active.forEach(reveal => reveal.complete());
      words.forEach(word => word.style.removeProperty("opacity"));
    };
  }, [reduced]);
}

export default function App() {
  usePageMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [paused, setPaused] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="topbar wrap" id="top" onKeyDown={event => {
      if (event.key === "Escape" && menuOpen) { setMenuOpen(false); menuButton.current?.focus(); }
    }}>
      <a href="#top" className="logo">Matheesha P.</a>
      <button className="menu-toggle" aria-expanded={menuOpen} aria-controls="navigation" ref={menuButton} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? "Close" : "Menu"}</button>
      <nav id="navigation" aria-label="Main navigation" className={menuOpen ? "open" : ""}>
        {navigation.map(item => <a key={item} href={"#" + item.toLowerCase()} onClick={() => setMenuOpen(false)}>{item}</a>)}
        <a className="pill resume" href={resume} target="_blank" rel="noreferrer">Résumé <span>↗</span></a>
      </nav>
    </header>
    <main id="main">
      <section className="hero wrap" id="hero-section">
        <p className="eyebrow"><img src={dot} alt="" />Software Engineer Intern — Sala Enterprises · Colombo</p>
        <div className="hero-row">
          <h1 aria-label="Matheesha Pathirana."><span className="name-line"><Letters text="Matheesha" /></span>{" "}<em className="name-line"><Letters text="Pathirana." /></em></h1>
          <img className="portrait" src={portrait} alt="Matheesha Pathirana" width="920" height="999" {...{ fetchpriority: "high" }} />
        </div>
        <div className="hero-rule" />
        <div className="intro"><p>Software engineering student and intern, building back-end systems, APIs and the products that sit on top of them.</p><a href="#about" className="scroll-cue">Scroll ↓</a></div>
      </section>
      <div className="strip" data-paused={paused}>
        <ul className="sr-only" aria-label="Skills">{skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
        <div className="marquee" aria-hidden="true">{[0, 1].map(copy => <div className="strip-copy" key={copy}>{skills.map(skill => <span key={skill}>{skill}<i>/</i></span>)}</div>)}</div>
        <button className="pause" aria-label={paused ? "Play skills animation" : "Pause skills animation"} onClick={() => setPaused(!paused)}>{paused ? "Play" : "Pause"}</button>
      </div>
      <section id="about" className="about wrap">
        <h2 className="section-label" data-reveal="label">(01) — About</h2>
        <div><p className="statement">{statement.split(" ").map((word, i) => <span key={i}>{word} </span>)}</p>
          <dl className="facts" data-reveal="group">{Object.entries(facts).map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
        </div>
      </section>
      <section className="work wrap" id="work">
        <div id="portfolio"><SectionHeading title="Selected work" label="(02) — Projects" /></div>
        {projects.map((project, index) => <ProjectRow key={project.title} project={project} index={index} />)}
      </section>
      <section id="experience" className="experience wrap">
        <SectionHeading title="Experience" label="(03) — Work & education" />
        {Object.entries(timeline).map(([group, rows]) => <div className="timeline" key={group}>
          <h3 className="meta" data-reveal="label">{group}</h3>
          <div data-reveal="group">{rows.map(([date, title, org, description]) => <div className="timeline-row" key={date}>
            <p className="meta">{date}</p><div><h4>{title}</h4><p className="org">{org}</p>{description && <p className="job-description">{description}</p>}</div>
          </div>)}</div>
        </div>)}
      </section>
      <section id="toolbox" className="toolbox"><div className="wrap" id="skills">
        <SectionHeading title="Toolbox" label="(04) — What I build with" />
        <div className="tools" data-reveal="group">{Object.entries(toolbox).map(([group, items]) => <div key={group}>
          <h3 className="meta">{group}</h3><ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
        </div>)}</div>
      </div></section>
      <section id="contact" className="contact"><div className="wrap">
        <div className="contact-grid"><div className="contact-copy">
          <p className="section-label" data-reveal="label">(05) — Contact</p>
          <h2 data-reveal="headline">Let’s build<br /><em>something<br />special.</em></h2>
          <a className="email" href={"mailto:" + email}>{email} ↗</a>
          <dl className="details">
            <div><dt>Based in</dt><dd>Colombo, Sri Lanka<br />GMT+5:30</dd></div>
            <div><dt>Interested in</dt><dd>Back-end &amp; full-stack engineering roles</dd></div>
            <div><dt>Elsewhere</dt><dd><a href={socials.GitHub}>GitHub ↗</a><br /><a href={socials.LinkedIn}>LinkedIn ↗</a></dd></div>
          </dl>
        </div><ContactForm /></div>
        <footer><p suppressHydrationWarning>© {new Date().getFullYear()} Matheesha Pathirana</p>
          <nav aria-label="Social profiles">{Object.entries(socials).map(([name, url]) => <a key={name} href={url} target="_blank" rel="noreferrer">{name}</a>)}</nav>
          <a href="#top">Back to top ↑</a>
        </footer>
      </div></section>
    </main>
  </>;
}
