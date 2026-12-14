import { useState, useRef, useEffect } from "react";
import {
  ArrowDown, ArrowUpRight, Code2, FileText, Github, Globe2,
  Home, Linkedin, Mail, Minus, Monitor, Music2, Search, X,
} from "lucide-react";

const skills = [
  "Java", "JavaScript", "TypeScript", "React", "TailwindCSS", "Node.js", "Express", "WebSockets",
  "PostgreSQL", "MongoDB", "Prisma", "Docker", "Nginx", "AWS", "Git", "GitHub",
];

const socials = [
  { label: "GitHub", href: "https://github.com/Satyam-101", icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/satyam-singh-a19896307/", icon: Linkedin },
  { label: "LeetCode", href: "https://leetcode.com/u/zM1qJXu4ty/", icon: Code2 },
  { label: "Email", href: "mailto:satyamsingh20p@gmail.com", icon: Mail },
];

function WindowTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="window-title">
      <span className="title-star">★</span>
      <span>{children}</span>
      <button className="tiny-close" aria-label="Decorative close button" tabIndex={-1} onClick={playClickSound}>×</button>
    </div>
  );
}

const playClickSound = () => {
  const audioContext = new AudioContext();
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();

  oscillator.type = "square";
  oscillator.frequency.setValueAtTime(900, audioContext.currentTime);
  oscillator.frequency.exponentialRampToValueAtTime(
    450,
    audioContext.currentTime + 0.045
  );

  gain.gain.setValueAtTime(0.06, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(
    0.001,
    audioContext.currentTime + 0.05
  );

  oscillator.connect(gain);
  gain.connect(audioContext.destination);

  oscillator.start();
  oscillator.stop(audioContext.currentTime + 0.05);

  oscillator.onended = () => audioContext.close();
};

function App() {
  const [active, setActive] = useState("home");
  const [soundOn, setSoundOn] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [visitorCount, setVisitorCount] = useState<number | null>(null);

  const jumpTo = (id: string) => {
    setActive(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        setSoundOn(true);
      } catch (error) {
        console.error("Music playback failed:", error);
      }
    } else {
      audio.pause();
      setSoundOn(false);
    }
  };

  useEffect(() => {
    const SESSION_KEY = "satyam_portfolio_visited";

    const updateCounter = async () => {
      try {
        const hasVisited = sessionStorage.getItem(SESSION_KEY);

        const endpoint = hasVisited
          ? "https://abacus.jasoncameron.dev/get/satyam-portfolio/visits"
          : "https://abacus.jasoncameron.dev/hit/satyam-portfolio/visits";

        const response = await fetch(endpoint);

        if (!response.ok) {
          throw new Error("Counter request failed");
        }

        const data = await response.json();

        setVisitorCount(data.value);

        if (!hasVisited) {
          sessionStorage.setItem(SESSION_KEY, "true");
        }
      } catch (error) {
        console.error("Visitor counter error:", error);
      }
    };

    updateCounter();
  }, []);

  return (
    <main className="desktop">
      <div className="browser">
        <header className="browser-top">
          <div className="caption-bar">
            <div className="caption-left"><span className="mini-app-icon">▣</span> Satyam's Homepage — Microsoft Internet Explorer</div>
            <div className="window-controls"><button aria-label="Minimize"><Minus /></button><button aria-label="Maximize">□</button><button aria-label="Close"><X /></button></div>
          </div>
          <nav className="menu-bar" aria-label="Browser menu"><span>File</span><span>Edit</span><span>View</span><span>Go</span><span>Favorites</span><span>Help</span></nav>
          <div className="toolbar">
            <div className="tool"><ArrowUpRight className="back-icon" /> <span>Back</span></div>
            <div className="tool disabled"><ArrowUpRight /> <span>Forward</span></div>
            <div className="tool"><Home /> <span>Home</span></div>
            <div className="tool"><Search /> <span>Search</span></div>
            <div className="tool"><span className="star">★</span><span>Favorites</span></div>
            <div className="tool"><Mail /><span>Mail</span></div>
            <div className="tool"><FileText /><span>Print</span></div>
            <div className="ie-mark">e</div>
          </div>
          <div className="address-row"><span>Address:</span><div className="address-field"><Globe2 /> https://satyamsingh.me</div><button className="go-button">↪ Go</button></div>
        </header>
        <audio
          ref={audioRef}
          src="/background-music.mp3"
          loop
          preload="auto"
        />
        <div className="page-layout">
          <aside className="sidebar">
            <section className="side-panel">
              <div className="side-heading">Navigation</div>
              {[
                { id: "home", label: "Home", icon: Home },
                { id: "about", label: "About Me", icon: Monitor },
                { id: "skills", label: "Skills", icon: Code2 },
                { id: "resume", label: "Resume", icon: FileText },
                { id: "links", label: "Links", icon: Globe2 },
              ].map(({ id, label, icon: Icon }) => (
                <button key={id} className={`nav-link ${active === id ? "selected" : ""}`} onClick={(e) => {
                  e.preventDefault();
                  playClickSound();
                  jumpTo(id)
                }}>
                  <Icon size={21} /><span>{label}</span>
                </button>
              ))}
            </section>
            <section className="side-panel now-playing">
              <strong>Now Playing:</strong>
              <button onClick={() => { playClickSound(); toggleMusic() }} className="music-toggle"><span>{soundOn ? "Ⅱ" : "▶"}</span> {soundOn ? "Paused" : "Good Vibes"} <Music2 size={15} /></button>
            </section>
            <div className="computer-art" aria-label="Retro computer illustration">
              <div className="monitor-screen"><span>▦</span></div><div className="monitor-base" />
              <div className="keyboard" />
              <div className="plant">♣</div>
            </div>
            <div className="sidebar-note">best viewed with curiosity ✦</div>
          </aside>

          <div className="content">
            <section className="hero" id="home">
              <div className="hero-stars">✦　·　✧　　·　✦　　·　✧</div>
              <img className="avatar" src="/Pixel_Avatar.png" alt="Pixel-art avatar" />
              <div className="hero-copy">
                <p className="eyebrow">WELCOME TO MY CORNER OF THE WEB</p>
                <h1>Hey, I'm Satyam! <span className="wave">👋</span></h1>
                <h2>Computer Science Student · Software Developer · Builder</h2>
                <div className="hero-links">
                  {socials.slice(0, 3).map((social) => <a href={social.href} target="_blank" rel="noreferrer" key={social.label} onClick={playClickSound}>[ {social.label} ]</a>)}
                  <a href="#resume" onClick={() => setActive("resume")}>[ Resume ↓ ]</a>
                </div>
              </div>
              <div className="moon">☾</div>
              <div className="cityline">▂▃▅▆▇▅▃▂▅▆▇▆▅▃▂</div>
            </section>

            <section className="retro-window about-window" id="about">
              <WindowTitle>~/about-me</WindowTitle>
              <div className="window-body about-body">
                <div className="about-content">
                  <p>
                    Hey, I'm <strong>Satyam !</strong>
                  </p>

                  <p>
                    A CS student from Bengaluru who enjoys building things with
                    code and figuring out how things work behind the scenes.
                  </p>

                  <p>
                    Most of my time goes into exploring backend engineering,
                    building full-stack applications, solving problems, and
                    occasionally breaking things just to understand how to fix them.
                  </p>

                  <p>
                    I enjoy turning random ideas into something real. Abhi seekh
                    raha hoon, bana raha hoon, aur har project ke saath thoda
                    better banne ki koshish kar raha hoon.
                  </p>

                  <p>
                    Always curious, always building, and definitely not done learning.
                  </p>
                </div>
                <div className="about-meta"><span className="online-dot" /> Currently exploring full-stack & backend engineering</div>
              </div>
            </section>

            <section className="retro-window" id="skills">
              <WindowTitle>~/skills</WindowTitle>

              <div className="window-body skills-body">
                <div className="skills-left">
                  <div className="skill-list">
                    {skills.map((skill) => (
                      <span className="skill-chip" key={skill}>{skill}</span>
                    ))}
                  </div>

                  <div className="exploring">
                    <h3>Currently Exploring ✦</h3>
                    <div className="skill-list">
                      <span className="skill-chip exploring-chip">DevOps</span>

                    </div>
                  </div>
                </div>

                <div className="terminal-cat">
                  <div className="terminal">
                    <span className="terminal-prompt">›</span>
                    <small>ready</small>
                  </div>
                  <span className="sleepy-cat">🐈💤</span>
                </div>
              </div>

              <p className="skill-footnote">
                A growing toolbox — always learning something new.
              </p>
            </section>

            <section className="retro-window" id="resume">
              <WindowTitle>~/resume</WindowTitle>
              <div className="window-body resume-body">
                <div className="pdf-icon"><FileText /><b>PDF</b></div>
                <div className="resume-copy"><a href="../public/satyam_resume.pdf" target="_blank" rel="noreferrer" onClick={playClickSound}>View My Resume.pdf <ArrowUpRight size={14} /></a><small>Last updated: December 2026 </small></div>
                <a className="win-button download-button" href="../public/satyam_resume.pdf" download>Download <ArrowDown size={16} /></a>
              </div>
            </section>

            <section className="retro-window links-window" id="links">
              <WindowTitle>~/find-me-around-the-web</WindowTitle>
              <div className="window-body social-grid">
                {socials.map(({ label, href, icon: Icon }) => (
                  <a className="social-card" href={href} key={label} target={href.startsWith("mailto:") ? "satyamsingh20p@gmail.com" : "_blank"} rel="noreferrer" onClick={playClickSound}>
                    <Icon size={19} /><span>{label}</span><ArrowUpRight size={13} />
                  </a>
                ))}
              </div>
            </section>
          </div>
        </div>

        <footer className="footer">
          <div className="flower-strip">✿　❀　✿　❁　✿</div>
          <div className="visitor">You are visitor{" "}
            <strong>
              #{String(visitorCount ?? 0).padStart(6, "0")}
            </strong>
          </div>
          <p>Made with <span className="heart">♥</span> and probably too much coffee.　© 2026 Satyam Singh</p>
          <div className="footer-status"><span className="online-dot" /> Online · Thanks for stopping by!</div>
        </footer>
        <div className="status-bar"><span><Globe2 size={13} /> Done</span><span className="status-online"><i /> Online</span></div>
      </div>
      <div className="desktop-note">A little corner of the internet, made with care.</div>
    </main>
  );
}

export default App;