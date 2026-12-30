import { useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Github, Mail } from "lucide-react";
import LiquidGlassButton from "@/components/kokonutui/liquid-glass-button";
import PageFlip from "@/components/kokonutui/page-flip";
import ReceiptPrinter from "@/components/kokonutui/receipt-printer";
import TearButton from "@/components/kokonutui/tear-button";
import TypewriterTitle from "@/components/kokonutui/type-writer";
import SonicBackground from "@/components/SonicBackground";

const EMAIL = "mohitsinghjadon07@gmail.com";
const GITHUB_PROFILE = "https://github.com/mohitsinghjadon07-png";
const BASE_URL = import.meta.env.BASE_URL;

const projects = [
  {
    number: "01",
    name: "NETRA",
    description:
      "A monitoring platform for college computer laboratories, bringing authorized endpoint visibility, device activity, alerts and administration into one dashboard.",
    stack: "React · TypeScript · FastAPI · Supabase",
    url: "https://github.com/mohitsinghjadon07-png/NETRA",
  },
  {
    number: "02",
    name: "ROADmind",
    description:
      "An adaptive autonomous-driving system designed around unstructured roads and mixed traffic conditions in India.",
    stack: "Autonomous systems · Path planning",
    url: "https://github.com/mohitsinghjadon07-png/ROADmind",
  },
  {
    number: "03",
    name: "EcoTrace",
    description:
      "A waste sorting, routing and traceability platform with facility operations, batch records and an AI-assisted guidance workflow.",
    stack: "Node.js · SQLite · Gemini API",
    url: "https://github.com/mohitsinghjadon07-png/ecotrace.",
  },
  {
    number: "04",
    name: "RAKSHA",
    description:
      "A disaster-response dashboard combining weather, earthquake information, risk zones, emergency resources and safer-route requests.",
    stack: "Node.js · Express · Leaflet · OpenStreetMap",
    url: "https://github.com/mohitsinghjadon07-png/RAKSHA",
  },
  {
    number: "05",
    name: "TRUSTNET",
    description:
      "A browser-based security analytics prototype that analyses supplied login-event CSV data and explains potentially risky patterns.",
    stack: "React · Python · Pyodide · TypeScript",
    url: "https://github.com/mohitsinghjadon07-png/TRUSTNET",
  },
];

function ProjectPage({ project }: { project: (typeof projects)[number] }) {
  return (
    <article className="project-page-content">
      <div>
        <h3>{project.name}</h3>
        <p className="project-page-description">{project.description}</p>
      </div>
      <div className="project-page-bottom">
        <p>{project.stack}</p>
        <a href={project.url} target="_blank" rel="noreferrer">
          View repository <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

function copyEmail() {
  if (navigator.clipboard?.writeText) {
    void navigator.clipboard.writeText(EMAIL).catch(() => {
      window.location.href = `mailto:${EMAIL}`;
    });
  } else {
    window.location.href = `mailto:${EMAIL}`;
  }
}

export default function App() {
  const [usePortraitPlaceholder, setUsePortraitPlaceholder] = useState(false);

  const handleQuickAction = (action: string) => {
    if (action === "email") {
      window.location.href = `mailto:${EMAIL}`;
      return;
    }
    if (action === "github") {
      window.open(GITHUB_PROFILE, "_blank", "noopener,noreferrer");
      return;
    }
    if (action === "projects") {
      document.getElementById("projects")?.scrollIntoView({ behavior: "auto", block: "start" });
    }
  };

  const projectPages = [
    <div className="project-cover" key="cover">
      <div className="cover-mark">MS<span>.</span></div>
      <div>
        <h3>PROJECT<br />ARCHIVE</h3>
      </div>
      <strong className="cover-year">SELECTED WORK</strong>
    </div>,
    ...projects.map((project) => <ProjectPage key={project.number} project={project} />),
    <div className="project-back-cover" key="back-cover">
      <span>END OF FILE</span>
      <strong>MORE<br />IN PROGRESS<span>.</span></strong>
      <a href={GITHUB_PROFILE} target="_blank" rel="noreferrer">Browse GitHub <ArrowUpRight size={16} /></a>
    </div>,
  ];

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Mohit Singh Jadon home">MS<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="header-mail" href={`mailto:${EMAIL}`} aria-label="Email Mohit">
          <Mail size={17} />
        </a>
      </header>

      <main id="main">
        <section className="hero" id="home" aria-labelledby="hero-title">
          <SonicBackground />
          <div className="hero-content">
            <div className="hero-copy">
              <h1 id="hero-title">MOHIT<br />SINGH JADON</h1>
              <TypewriterTitle
                as="h2"
                className="typewriter-wrap"
                textClassName="typewriter-text"
                sequences={[
                  { text: "CYBERSECURITY STUDENT" },
                  { text: "SOFTWARE DEVELOPER" },
                  { text: "BUILDER OF NETRA" },
                ]}
                typingSpeed={68}
                deleteSpeed={34}
                startDelay={350}
                pauseBeforeDelete={1500}
                loopDelay={550}
                autoLoop
                naturalVariance={false}
              />
              <p className="hero-summary">
                Cybersecurity student and developer focused on building practical software, security tools and products that solve real problems.
              </p>
              <div className="hero-actions">
                <LiquidGlassButton
                  label="Explore"
                  icon={ArrowRight}
                  actions={[
                    { id: "projects", label: "View projects", icon: ArrowDown, done: "Projects below" },
                    { id: "email", label: "Email me", icon: Mail, done: "Opening email" },
                    { id: "github", label: "GitHub profile", icon: Github, done: "Opening GitHub" },
                  ]}
                  onSelect={handleQuickAction}
                  className="hero-liquid-button"
                />
                <a className="text-link" href={`mailto:${EMAIL}`}>
                  Contact me <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="hero-portrait-wrap">
              <div className="portrait-frame">
                <img
                  src={`${BASE_URL}images/${usePortraitPlaceholder ? "portrait-placeholder.svg" : "mohit-portrait.webp"}`}
                  alt="Portrait of Mohit Singh Jadon wearing transparent-frame glasses"
                  onError={() => setUsePortraitPlaceholder(true)}
                  fetchPriority="high"
                />
                <span className="portrait-edge" aria-hidden="true" />
              </div>
            </div>
          </div>
        </section>

        <section className="about section-shell" id="about" aria-labelledby="about-title">
          <div className="section-heading">
            <h2 id="about-title">A little about<br /><em>what I do.</em></h2>
          </div>
          <div className="about-copy">
            <p className="about-lead">
              I’m a second-year Cyber Security student based in Indore, India. I enjoy taking ideas from a rough problem statement to a working product.
            </p>
            <p>
              My current focus is endpoint and network security, web development, and building tools that make technical work easier to understand and use. NETRA is the project I’m developing most actively.
            </p>
            <a className="inline-link" href={GITHUB_PROFILE} target="_blank" rel="noreferrer">
              Find me on GitHub <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </section>

        <section className="projects section-shell" id="projects" aria-labelledby="projects-title">
          <div className="section-heading projects-heading">
            <h2 id="projects-title">Selected<br /><em>projects.</em></h2>
            <p>A selection of projects I’ve built or am actively developing.</p>
          </div>
          <div className="book-frame">
            <PageFlip pages={projectPages} className="portfolio-book" aria-label="Project portfolio book" />
          </div>
          <a className="all-projects-link" href={GITHUB_PROFILE} target="_blank" rel="noreferrer">
            All repositories on GitHub <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </section>

        <section className="skills section-shell" id="skills" aria-labelledby="skills-title">
          <div className="section-heading">
            <h2 id="skills-title">Tools I use<br /><em>to build.</em></h2>
          </div>
          <div className="skills-content">
            <p className="skills-lead">A practical mix of security, software and interface development.</p>
            <div className="skill-list" aria-label="Technical skills">
              {[
                "Python",
                "C++",
                "React",
                "TypeScript",
                "JavaScript",
                "FastAPI",
                "Node.js",
                "PostgreSQL",
                "Supabase",
                "Git & GitHub",
                "Tailwind CSS",
                "Linux",
              ].map((skill) => <span key={skill}>{skill}</span>)}
            </div>
            <p className="skills-note">I’m still developing depth in several of these areas; the projects show where I’ve applied them.</p>
          </div>
        </section>

        <section className="contact section-shell" id="contact" aria-labelledby="contact-title">
          <div className="contact-heading">
            <h2 id="contact-title">Have something<br /><em>worth building?</em></h2>
            <p>For project discussions, collaboration or a straightforward introduction, send me an email.</p>
            <a className="email-address" href={`mailto:${EMAIL}`}>{EMAIL} <ArrowUpRight size={19} /></a>
          </div>
          <div className="contact-interactions">
            <div className="receipt-shell">
              <ReceiptPrinter
                merchant="MOHIT SINGH JADON"
                order="CONTACT"
                date="OPEN FOR CONVERSATION"
                items={[{ name: "DIRECT EMAIL", quantity: 1, price: 0 }]}
                tax={0}
                currency="INR"
                locale="en-IN"
                autoPrint
                className="contact-receipt"
              />
            </div>
            <TearButton
              tone="muted"
              label="Copy my email"
              description="Tear the tab to copy the address"
              stubLabel="COPY"
              confirmedLabel="Email copied"
              confirmedDescription="Paste it into your mail app"
              onConfirm={copyEmail}
              resetAfter={0}
              className="copy-email-tear"
            />
            <a className="email-button" href={`mailto:${EMAIL}`}>
              <Mail size={17} /> Send an email <ArrowUpRight size={16} />
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="wordmark" href="#home">MS<span>.</span></a>
        <span>© {new Date().getFullYear()} Mohit Singh Jadon</span>
        <a href={GITHUB_PROFILE} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15} /></a>
      </footer>
    </>
  );
}
