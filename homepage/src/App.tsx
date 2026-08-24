import {
  ArrowRight,
  Bot,
  Check,
  ChevronRight,
  Code2,
  FileCode2,
  FileText,
  Github,
  Globe2,
  GraduationCap,
  Instagram,
  Linkedin,
  Menu,
  MessageCircle,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  Terminal,
  Trophy,
  X,
  Zap,
} from "lucide-react";
import { useState } from "react";

const whatsapp =
  "https://wa.me/917396704622?text=Hey%20Praneeth%2C%20I%20want%20to%20level%20up%20my%20project";

const projects = [
  {
    title: "QuantumQA",
    type: "AI reasoning platform",
    image: "/deliverables/quantumqa_landing.webp",
    tags: ["AI", "Full-stack", "Motion UI"],
    level: "S-RANK",
    className: "project-main",
  },
  {
    title: "FoodShare AI",
    type: "Smart donation network",
    image: "/deliverables/foodshare_landing.webp",
    tags: ["Platform", "3D UI"],
    level: "A-RANK",
    className: "",
  },
  {
    title: "CephGrow AI",
    type: "Clinical prediction suite",
    image: "/deliverables/cephgrow_landing.webp",
    tags: ["Healthcare", "AI"],
    level: "A-RANK",
    className: "",
  },
  {
    title: "VocaVision",
    type: "Interview intelligence",
    image: "/deliverables/vocavision_landing.webp",
    tags: ["Analytics", "AI"],
    level: "A-RANK",
    className: "",
  },
  {
    title: "SignalFlare",
    type: "Emergency response network",
    image: "/deliverables/signalflare_landing.webp",
    tags: ["Network", "Realtime"],
    level: "BOSS",
    className: "project-wide",
  },
];

const questModes = [
  {
    id: "build",
    icon: Rocket,
    number: "01",
    label: "Build from zero",
    title: "Turn the idea in your notes app into a real product.",
    copy: "A focused, production-ready project with a sharp interface, clean architecture and a live deployment you can confidently show.",
    rewards: ["Project strategy + feature scope", "Full-stack build + deployment", "README, demo flow and handoff"],
    xp: "MAXIMUM XP",
  },
  {
    id: "upgrade",
    icon: Zap,
    number: "02",
    label: "Upgrade my project",
    title: "Take the project you already have from average to memorable.",
    copy: "We tighten the concept, rebuild weak screens, add the right features and remove the parts that make the demo feel unfinished.",
    rewards: ["UI/UX and codebase audit", "Feature and performance upgrade", "Deployment and presentation polish"],
    xp: "HIGH XP",
  },
  {
    id: "launch",
    icon: Trophy,
    number: "03",
    label: "Package for placements",
    title: "Make the work easy to understand, defend and share.",
    copy: "Turn your build into a complete career asset with a clean repository, project story, documentation, slides and viva preparation.",
    rewards: ["GitHub + portfolio positioning", "Report, diagrams and slides", "Viva questions + launch copy"],
    xp: "CAREER XP",
  },
];

const outputs = [
  { icon: Globe2, title: "A live product", copy: "Responsive, deployed and ready to open on any device." },
  { icon: Github, title: "A clean repository", copy: "Structured code and a README that tells the project story." },
  { icon: FileText, title: "College-ready docs", copy: "Reports, diagrams and presentation material that match the build." },
  { icon: GraduationCap, title: "Viva confidence", copy: "A clear explanation path and likely questions to practise." },
];

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  return (
    <article className={`project-card ${project.className}`}>
      <img src={project.image} alt={`${project.title} product interface`} loading="lazy" decoding="async" />
      <div className="project-shade" />
      <div className="project-rank">{project.level}</div>
      <div className="project-info">
        <span>{project.type}</span>
        <h3>{project.title}</h3>
        <div className="tag-row">{project.tags.map((tag) => <small key={tag}>{tag}</small>)}</div>
      </div>
      <span className="project-open"><ArrowRight size={18} /></span>
    </article>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeQuest, setActiveQuest] = useState(questModes[0].id);
  const quest = questModes.find((item) => item.id === activeQuest) ?? questModes[0];
  const QuestIcon = quest.icon;

  return (
    <main>
      <div className="ambient" aria-hidden="true" />
      <nav className="nav shell" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="Project Studio home">
          <span className="brand-mark"><Code2 size={18} /></span>
          <span>PROJECT/STUDIO</span>
        </a>
        <div className="nav-links">
          <a href="#work">Work</a>
          <a href="#services">Quests</a>
          <a href="#process">Process</a>
          <a href="#contact">Contact</a>
        </div>
        <a className="nav-cta" href={whatsapp} target="_blank" rel="noreferrer">
          Start a build <ArrowRight size={15} />
        </a>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu" aria-expanded={menuOpen}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {menuOpen && (
        <div className="mobile-menu shell">
          <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
          <a href="#services" onClick={() => setMenuOpen(false)}>Quests</a>
          <a href="#process" onClick={() => setMenuOpen(false)}>Process</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          <a href={whatsapp} target="_blank" rel="noreferrer">Start a build</a>
        </div>
      )}

      <section className="hero shell" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span className="live-dot" /> BUILD MODE: ONLINE <span>•</span> FOR STUDENTS WHO WANT AN EDGE</div>
          <h1>Your degree gets you in.<br /><em>Your projects make you unforgettable.</em></h1>
          <p className="hero-lede">
            Portfolio-ready apps, AI builds, documentation and launch support—crafted to look serious, work smoothly and survive the viva.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href={whatsapp} target="_blank" rel="noreferrer">
              <MessageCircle size={18} /> Start your project <ArrowRight size={17} />
            </a>
            <a className="button button-ghost" href="#work"><Sparkles size={17} /> Explore builds</a>
          </div>
          <div className="proof-row">
            <span><Check size={14} /> Real deployment</span>
            <span><Check size={14} /> Clean GitHub</span>
            <span><Check size={14} /> Viva-ready</span>
          </div>
        </div>

        <div className="quest-console" aria-label="Project readiness interface">
          <div className="console-top">
            <span className="console-id">PLAYER_01 / CAREER BUILD</span>
            <span className="status-pill"><span /> SYSTEM READY</span>
          </div>
          <div className="rank-block">
            <div>
              <span className="micro-label">CURRENT RANK</span>
              <strong>PLACEMENT<br />READY</strong>
            </div>
            <div className="rank-orbit" aria-hidden="true">
              <span className="rank-letter">A</span>
              <i /><i /><i />
            </div>
          </div>
          <div className="xp-block">
            <div className="xp-label"><span>PROFILE XP</span><strong>84%</strong></div>
            <div className="xp-track"><span /></div>
          </div>
          <div className="mission-list">
            <div className="mission complete"><span>01</span><div><small>MISSION COMPLETE</small><b>Production project</b></div><Check size={16} /></div>
            <div className="mission active"><span>02</span><div><small>ACTIVE QUEST</small><b>Portfolio + story</b></div><ArrowRight size={16} /></div>
            <div className="mission"><span>03</span><div><small>NEXT UNLOCK</small><b>Interview confidence</b></div><Github size={16} /></div>
          </div>
          <div className="console-footer"><span>120+ BUILDS SHIPPED</span><span>SCROLL TO ENTER ↓</span></div>
        </div>
      </section>

      <section className="ticker" aria-label="Project Studio services">
        <div className="ticker-track">
          {["FULL-STACK BUILDS", "AI / ML PROJECTS", "MOTION UI", "GITHUB POLISH", "DOCUMENTATION", "VIVA PREP", "FULL-STACK BUILDS", "AI / ML PROJECTS", "MOTION UI", "GITHUB POLISH", "DOCUMENTATION", "VIVA PREP"].map((item, index) => (
            <span key={`${item}-${index}`}><i />{item}</span>
          ))}
        </div>
      </section>

      <section className="work-section shell section" id="work">
        <div className="section-head">
          <div><span className="section-kicker">// SELECTED BUILDS</span><h2>Proof that looks<br /><em>impossible to ignore.</em></h2></div>
          <p>Distinct products with real interfaces, purposeful features and the kind of visual finish that makes someone stop scrolling.</p>
        </div>
        <div className="project-grid">{projects.map((project) => <ProjectCard key={project.title} project={project} />)}</div>
        <div className="work-caption"><span><i /> LIVE PROJECT ARCHIVE</span><a href="https://github.com/PraneethPW" target="_blank" rel="noreferrer">Explore GitHub <ArrowRight size={16} /></a></div>
      </section>

      <section className="quest-section section" id="services">
        <div className="shell">
          <div className="section-head centered">
            <div><span className="section-kicker">// CHOOSE YOUR QUEST</span><h2>Where are you<br /><em>stuck right now?</em></h2></div>
            <p>Pick your current situation. The mission changes, but the goal stays the same: a project you can actually be proud to show.</p>
          </div>
          <div className="quest-selector">
            <div className="quest-tabs" role="tablist" aria-label="Project services">
              {questModes.map((mode) => {
                const Icon = mode.icon;
                return (
                  <button key={mode.id} role="tab" aria-selected={activeQuest === mode.id} className={activeQuest === mode.id ? "selected" : ""} onClick={() => setActiveQuest(mode.id)}>
                    <span className="quest-num">{mode.number}</span><Icon size={19} /><b>{mode.label}</b><ChevronRight size={17} />
                  </button>
                );
              })}
            </div>
            <div className="quest-detail" role="tabpanel" key={quest.id}>
              <div className="quest-detail-top"><span className="quest-icon"><QuestIcon size={25} /></span><span className="xp-chip">+ {quest.xp}</span></div>
              <span className="micro-label">QUEST {quest.number} / ACTIVE</span>
              <h3>{quest.title}</h3>
              <p>{quest.copy}</p>
              <div className="reward-box">
                <span>MISSION REWARDS</span>
                {quest.rewards.map((reward) => <div key={reward}><Check size={15} />{reward}</div>)}
              </div>
              <a className="button button-primary" href={whatsapp} target="_blank" rel="noreferrer">Accept this quest <ArrowRight size={17} /></a>
            </div>
          </div>
        </div>
      </section>

      <section className="outputs-section shell section">
        <div className="outputs-intro">
          <span className="section-kicker">// YOUR LOADOUT</span>
          <h2>More than<br />a ZIP file.</h2>
          <p>You leave with a complete project system—built, presented and ready for the questions that come next.</p>
        </div>
        <div className="output-grid">
          {outputs.map((item, index) => {
            const Icon = item.icon;
            return <article key={item.title}><span className="output-index">0{index + 1}</span><Icon /><h3>{item.title}</h3><p>{item.copy}</p></article>;
          })}
        </div>
      </section>

      <section className="process-section section" id="process">
        <div className="shell">
          <div className="process-copy"><span className="section-kicker">// THE PLAYTHROUGH</span><h2>From “I have an idea”<br /><em>to “here’s the live link.”</em></h2></div>
          <div className="level-map">
            {[
              ["01", "Scope", "We lock the idea, audience and the few features that make it worth building.", Target],
              ["02", "Build", "The product takes shape in focused milestones with the hard parts handled early.", FileCode2],
              ["03", "Polish", "UI, motion, performance, responsiveness and the project story come together.", Sparkles],
              ["04", "Launch", "You get the live product, repository, documents and a confident demo path.", Rocket],
            ].map(([number, title, copy, Icon], index) => {
              const LevelIcon = Icon as typeof Target;
              return <article key={title as string} className={index === 3 ? "level-final" : ""}><div className="level-node"><LevelIcon size={19} /></div><span>LEVEL {number as string}</span><h3>{title as string}</h3><p>{copy as string}</p>{index < 3 && <i className="level-line" />}</article>;
            })}
          </div>
        </div>
      </section>

      <section className="stat-section shell">
        <div className="stat-label"><Terminal size={17} /><span>STUDIO TELEMETRY</span></div>
        <div><strong>120+</strong><span>projects<br />delivered</span></div>
        <div><strong>95+</strong><span>repositories<br />upgraded</span></div>
        <div><strong>110+</strong><span>docs and<br />diagrams</span></div>
        <div className="signal"><span /><small>ACCEPTING<br />NEW BUILDS</small></div>
      </section>

      <section className="cta-section shell section" id="contact">
        <div className="cta-grid" aria-hidden="true" />
        <div className="cta-orb" aria-hidden="true"><Bot /></div>
        <span className="section-kicker">// NEXT PLAYER</span>
        <h2>Your project could be<br /><em>the next one here.</em></h2>
        <p>Send your semester, deadline, current idea and whatever you already have. You’ll get a realistic plan—not a generic package.</p>
        <div className="hero-actions">
          <a className="button button-primary" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={18} /> Open WhatsApp <ArrowRight size={17} /></a>
          <a className="button button-ghost" href="mailto:praneethreddy0112@gmail.com">Send an email</a>
        </div>
        <span className="cta-note"><ShieldCheck size={14} /> NO PRESSURE • CLEAR SCOPE • HONEST TIMELINE</span>
      </section>

      <footer className="footer shell">
        <a className="brand" href="#top"><span className="brand-mark"><Code2 size={18} /></span><span>PROJECT/STUDIO</span></a>
        <p>Built for students who refuse to submit boring work.</p>
        <div className="socials">
          <a href="https://github.com/PraneethPW" target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
          <a href="https://www.linkedin.com/in/praneethreddy0112" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
          <a href="https://www.instagram.com/praneeth.codes" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram /></a>
        </div>
        <small>© {new Date().getFullYear()} Praneeth. All systems operational.</small>
      </footer>

      <a className="mobile-whatsapp" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={18} /> Start your project</a>
    </main>
  );
}
