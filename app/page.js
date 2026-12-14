"use client";

import { useState, useEffect, useRef } from "react";

export default function Home() {
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [terminalLogs, setTerminalLogs] = useState([
    { type: "welcome", text: "Welcome to Mahbub's portfolio.\nType help to see available commands." }
  ]);
  const [commandInput, setCommandInput] = useState("");
  const [selectedCertIndex, setSelectedCertIndex] = useState(null);
  const [activeGallery, setActiveGallery] = useState(null); // "ict" | "cargo" | null
  const [zoomedSlideIndex, setZoomedSlideIndex] = useState(null);
  const [isZoomed, setIsZoomed] = useState(false);

  const cursorRef = useRef(null);
  const cursorRingRef = useRef(null);
  const terminalInputRef = useRef(null);
  const terminalOutputRef = useRef(null);

  const projectGalleries = {
    ict: {
      title: "CAAB ICT & e-Governance Portal",
      subtitle: "CAAB Headquarters (0001)",
      slides: [
        
        {
          shortLabel: "Login Portal",
          label: "CAAB Portal Login",
          image: "/resources/images/ICT login.png"
        },
        {
          shortLabel: "Dashboard",
          label: "Store & Inventory – Executive Summary",
          image: "/resources/images/ICT Dash.png"
        }
      ]
    },
    cargo: {
      title: "Managed Cargo Automation System, CAAB",
      subtitle: "Shah Amanat International Airport (0008)",
      slides: [
       
        {
          shortLabel: "Login Portal",
          label: "Cargo System Login",
          image: "/resources/images/Cargo Login.png"
        },
         {
          shortLabel: "Dashboard",
          label: "Cargo Analytics Dashboard",
          image: "/resources/images/Cargo Dash.png"
        }
      ]
    }
  };

  const certificates = [
    {
      id: "01",
      type: "CERTIFICATION",
      title: "SQL (Advanced) Certificate",
      issuer: "HackerRank · Earned 10 Nov, 2026",
      credentialId: "5F64F235D42A",
      verifyUrl: "https://www.hackerrank.com/certificates/5f64f235d42a",
      details: "Covers query optimization, data modeling, indexing, window functions, and pivots in SQL.",
      image: "/resources/images/SQL.png"
    },
    {
      id: "02",
      type: "CERTIFICATION",
      title: "Software Engineer Certification",
      issuer: "HackerRank · Earned 10 Nov, 2026",
      credentialId: "30B69714BAEB",
      verifyUrl: "https://www.hackerrank.com/certificates/30b69714baeb",
      details: "HackerRank role certification covering problem solving, REST APIs, backend logic, and SQL.",
      image: "/resources/images/Software.png"
    },
    {
      id: "03",
      type: "CERTIFICATION",
      title: "Software Development Certification",
      issuer: "SimpliLearn · Online (Jun 2026)",
      details: "Enterprise software development practices, architecture, and system design.",
      image: "/resources/images/software-development.png"
    },
    {
      id: "04",
      type: "CERTIFICATION",
      title: "Full Stack Developer Certification",
      issuer: "SimpliLearn · Online (May 2026 – Jun 2026)",
      details: "End-to-end full-stack web application development across frontend, backend APIs, and databases.",
      image: "/resources/images/full-stack.png"
    },
    {
      id: "05",
      type: "TRAINING",
      title: "Machine Learning Training (3 Months)",
      issuer: "IUBAT, Dhaka (2025)",
      details: "Hands-on 3-month training covering PyTorch, TensorFlow, and Google Colab.",
      image: null
    }
  ];

  const commands = {
    help: "commands: about · education · experience · projects · research · skills · contact · github",
    about: "Md. Mahbub Hasan Akash — Software Developer (Java, Spring Boot, .NET Core, Full-Stack) & Published AI/ML Researcher.",
    education: "M.Sc. in CSE (Professional) @ BUP (Ongoing, Jan 2027) · B.Sc. in CSE @ IUBAT (2026, CGPA 3.44/4.00).",
    experience: "Software Support Engineer @ SIMEC System LTD (CAAB ICT/e-Governance & Cargo Automation, Feb 2026–Present) · IT Support Intern @ Purbani Group (Oct–Dec 2025).",
    projects: "CAAB ICT & e-Governance · CAAB Cargo Automation System · MikroTik Enterprise Network (AAA/VLAN) · Automatic Hand Sanitizer (HC-SR04) · Arduino Pedestrian Crossing.",
    research: "Swin + Temporal Transformer + YOLOv11s (Cholec80, arXiv:2610.35005) · Underwater Swin-GAN (IEEE Xplore) · Dental Implant Robotics AI (Springer) · NE Indian Coins Dataset (DOI: 10.1016/j.media.2024.103092).",
    skills: "Java · Python · C# · TypeScript · Spring Boot · .NET Core · React/Next.js · Angular · MS SQL Server · PostgreSQL · Oracle · JasperReports · Docker · GCP · PyTorch · TensorFlow.",
    contact: "Uttara, Dhaka 1230, Bangladesh · 01793361422 / 01521756704 · mahbub.akashp@gmail.com",
    github: "https://github.com/mahbub5467"
  };

  // Lock body scroll when any modal is open
  useEffect(() => {
    if (isTerminalOpen || selectedCertIndex !== null || activeGallery !== null) {
      document.body.classList.add("modal-open");
    } else {
      document.body.classList.remove("modal-open");
    }
    return () => document.body.classList.remove("modal-open");
  }, [isTerminalOpen, selectedCertIndex, activeGallery]);

  // Custom Cursor
  useEffect(() => {
    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;
    let animationFrameId;

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (cursorRef.current) {
        cursorRef.current.style.left = `${mouseX}px`;
        cursorRef.current.style.top = `${mouseY}px`;
      }
    };

    const animateCursor = () => {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      if (cursorRingRef.current) {
        cursorRingRef.current.style.left = `${ringX}px`;
        cursorRingRef.current.style.top = `${ringY}px`;
      }
      animationFrameId = requestAnimationFrame(animateCursor);
    };

    window.addEventListener("mousemove", handleMouseMove);
    animateCursor();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsTerminalOpen(false);
        setSelectedCertIndex(null);
        setActiveGallery(null);
        setZoomedSlideIndex(null);
        setIsZoomed(false);
      }
      if (selectedCertIndex !== null) {
        if (e.key === "ArrowRight") {
          setSelectedCertIndex((prev) => (prev + 1) % certificates.length);
          setIsZoomed(false);
        }
        if (e.key === "ArrowLeft") {
          setSelectedCertIndex((prev) => (prev - 1 + certificates.length) % certificates.length);
          setIsZoomed(false);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedCertIndex]);

  // Terminal Handler
  const handleCommandSubmit = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      const query = commandInput.trim().toLowerCase();
      if (!query) return;

      if (query === "clear" || query === "cls") {
        setTerminalLogs([]);
        setCommandInput("");
        return;
      }

      const response = commands[query] || "Command not found. Type help.";
      setTerminalLogs((prev) => [...prev, { cmd: query, res: response }]);
      setCommandInput("");

      setTimeout(() => {
        if (terminalOutputRef.current) {
          terminalOutputRef.current.scrollTop = terminalOutputRef.current.scrollHeight;
        }
      }, 50);
    }
  };

  return (
    <>
      {/* Background Grids & Elements */}
      <div className="noise"></div>
      <div className="bg-grid"></div>
      <div className="glow g1"></div>
      <div className="glow g2"></div>

      {/* Custom Cursor */}
      <div ref={cursorRef} className="cursor"></div>
      <div ref={cursorRingRef} className="cursor-ring"></div>

      {/* Header */}
      <header className="site-header">
        <a href="#home" className="brand">
          <span className="brand-mark">MH</span>
          <span className="brand-info">
            <strong>Md. Mahbub Hasan Akash</strong>
            <small>Software Developer · Full-Stack & AI/ML</small>
          </span>
        </a>

        <nav className="main-nav">
          <a href="#home" className="active">Home</a>
          <a href="#about">About</a>
          <a href="#education">Education</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#research">Research</a>
          <a href="#skills">Skills</a>
          <a href="#certificates">Certificates</a>
          <a href="#contact">Contact</a>
        </nav>

        <button
          className="terminal-btn"
          id="openTerminal"
          type="button"
          onClick={() => {
            setIsTerminalOpen(true);
            setTimeout(() => terminalInputRef.current?.focus(), 100);
          }}
        >
          <i className="fa-solid fa-terminal"></i> Terminal
        </button>
      </header>

      <main>
        {/* HERO SECTION */}
        <section id="home" className="hero">
          <video className="hero-bg-video" autoPlay muted loop playsInline preload="auto">
            <source src="/resources/videos/animate.mp4" type="video/mp4" />
            Your browser does not support video.
          </video>
          <div className="hero-video-overlay"></div>
          <div className="hero-cinematic"></div>

          <div className="hero-left">
            <div className="eyebrow">
              <span className="status-dot"></span>
              JAVA · SPRING BOOT · .NET CORE · FULL-STACK & AI/ML
            </div>
            <h1>
              Building <br /> software. <br />
              <span className="gradient-text">Teaching machines.</span>
            </h1>
            <p className="hero-description">
              Results-driven Software Developer designing, developing, and deploying enterprise-scale web applications and ICT/e-Governance solutions for the Civil Aviation Authority of Bangladesh (CAAB), alongside published research in Machine Learning, Deep Learning, and Computer Vision.
            </p>
            <div className="buttons">
              <a
                href="/resources/files/Mahbub_Hasan_Akash_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn light"
              >
                <i className="fa-solid fa-eye"></i> View CV
              </a>
              <a
                href="/resources/files/Mahbub_Hasan_Akash_CV.pdf"
                className="btn outline"
                download
              >
                <i className="fa-solid fa-download"></i> Download CV
              </a>
            </div>
            <div className="socials hero-socials">
              <a href="https://github.com/mahbub5467" target="_blank" rel="noopener noreferrer" title="GitHub">
                <i className="fa-brands fa-github"></i>
              </a>
              <a href="https://www.linkedin.com/in/mahbub-hasan-003841395/" target="_blank" rel="noopener noreferrer" title="LinkedIn">
                <i className="fa-brands fa-linkedin-in"></i>
              </a>
              <a href="https://scholar.google.com/citations?user=KeUB7-0AAAAJ&hl=en&oi=ao" target="_blank" rel="noopener noreferrer" title="Google Scholar">
                <i className="fa-solid fa-graduation-cap"></i>
              </a>
              <a href="https://www.researchgate.net/profile/Md-Akash-25" target="_blank" rel="noopener noreferrer" title="ResearchGate">
                <i className="fa-brands fa-researchgate"></i>
              </a>
              <a href="https://www.facebook.com/mahbub.akash546/" target="_blank" rel="noopener noreferrer" title="Facebook">
                <i className="fa-brands fa-facebook-f"></i>
              </a>
            </div>
          </div>

          <div className="hero-right">
            <div className="portrait">
              <div className="profile-header">
                <span>PROFILE SCAN</span>
                <b>100%</b>
              </div>
              <div className="photo-placeholder">
                <img
                  src="/resources/images/Profile.png"
                  alt="Md. Mahbub Hasan Akash"
                  className="profile-image"
                />
              </div>
              <div className="scan"></div>
              <span className="corner c-tl"></span>
              <span className="corner c-tr"></span>
              <span className="corner c-bl"></span>
              <span className="corner c-br"></span>
              <div className="data-card data-one">
                <small>SOFTWARE</small>
                <strong>ENGINEERING</strong>
              </div>
              <div className="data-card data-two">
                <small>AI / CV</small>
                <strong>RESEARCH</strong>
              </div>
              <div className="profile-bottom">
                <span>SYSTEM STATUS</span>
                <strong>● ONLINE</strong>
              </div>
            </div>
          </div>
        </section>

        {/* JOURNEY SECTION */}
        <section className="journey section" id="about">
          <div className="journey-intro">
            <div className="kicker">THE JOURNEY</div>
            <h2>Code <span>→</span> Intelligence</h2>
            <p>From enterprise software engineering to artificial intelligence and published research.</p>
          </div>
          <div className="journey-grid">
            <a href="#experience" className="path-card">
              <div className="path-number">01</div>
              <div className="path-icon"><i className="fa-solid fa-code"></i></div>
              <div>
                <small>ENGINEERING</small>
                <h3>Enterprise & Full-Stack</h3>
                <p>Designing RESTful APIs, Java/Spring Boot & .NET Core backends, SQL optimization, JasperReports, Docker, and CI/CD rollouts.</p>
              </div>
              <span className="path-arrow">→</span>
            </a>
            <a href="#research" className="path-card">
              <div className="path-number">02</div>
              <div className="path-icon ai"><i className="fa-solid fa-brain"></i></div>
              <div>
                <small>INTELLIGENCE</small>
                <h3>AI & Computer Vision</h3>
                <p>Published research in Swin Transformers, YOLO-guided surgical recognition, GAN image reconstruction, and medical AI.</p>
              </div>
              <span className="path-arrow">→</span>
            </a>
          </div>
        </section>

        {/* ABOUT DETAILS SECTION */}
        <section className="section split" id="about-details">
          <div>
            <div className="kicker">ABOUT ME</div>
            <h2>Software developer <br /><em>with a research mindset.</em></h2>
          </div>
          <div className="about-content">
            <p className="copy">
              I am Md. Mahbub Hasan Akash, a Software Developer and published AI/ML researcher based in Uttara, Dhaka, Bangladesh. I build enterprise web applications using Java, Spring Boot, Spring MVC, .NET Core, Node.js, React.js, Next.js, Angular, and relational databases (MS SQL Server, PostgreSQL, MySQL, Oracle).
            </p>
            <p className="copy">
              Currently working as a Software Support Engineer at SIMEC System LTD, contributing to architecture, testing, Docker/CI-CD deployment, UAT, and operational support of the Civil Aviation Authority of Bangladesh (CAAB) ICT/e-Governance and Cargo Automation systems.
            </p>
            <div className="chips">
              <span>Java</span><span>Spring Boot</span><span>.NET Core</span><span>React.js</span>
              <span>Next.js</span><span>Angular</span><span>MS SQL Server</span><span>PostgreSQL</span>
              <span>JasperReports</span><span>Docker</span><span>Python</span><span>PyTorch</span>
            </div>
          </div>
        </section>

        {/* EDUCATION SECTION */}
        <section className="section" id="education">
          <div className="section-head">
            <div>
              <div className="kicker">EDUCATION</div>
              <h2>Academic background.</h2>
            </div>
          </div>

          <div className="education-list">
            <div className="education-card">
              <div className="education-logo">
                <img src="/resources/images/BUP.png" alt="BUP" />
              </div>
              <div className="education-content">
                <small>MASTER'S DEGREE · ONGOING (JAN 2027)</small>
                <h3>Master of Computer Science and Engineering (Professional)</h3>
                <p className="university">Bangladesh University of Professionals (BUP) — Dhaka, Bangladesh</p>
                <p className="education-status"><i className="fa-solid fa-spinner"></i>Jan 2027 · Ongoing</p>
                <div className="chips">
                  <span>Advanced CSE</span><span>Software Architecture</span><span>Artificial Intelligence</span><span>Research</span>
                </div>
              </div>
              <div className="education-year">2027</div>
            </div>

            <div className="education-card">
              <div className="education-logo">
                <img src="/resources/images/IUBAT.png" alt="IUBAT" />
              </div>
              <div className="education-content">
                <small>BACHELOR'S DEGREE · 2026</small>
                <h3>B.Sc. in Computer Science & Engineering</h3>
                <p className="university">IUBAT — International University of Business Agriculture and Technology</p>
                <p className="education-status"><i className="fa-solid fa-circle-check"></i> Graduated: 2026 · CGPA: 3.44 / 4.00</p>
                <div className="chips">
                  <span>CGPA 3.44 / 4.00</span><span>Software Engineering</span><span>Computer Vision</span><span>Machine Learning</span>
                </div>
              </div>
              <div className="education-year">2026</div>
            </div>
          </div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section className="section" id="experience">
          <div className="section-head">
            <div>
              <div className="kicker">EXPERIENCE</div>
              <h2>Where I work.</h2>
            </div>
            <div className="live"><i></i> CURRENTLY WORKING</div>
          </div>

          <div className="experience-list">
            <div className="experience-card">
              <div className="exp-date">
                Feb 2026 <span>—</span> PRESENT
                <small className="exp-location">Uttara, Dhaka</small>
              </div>
              <div className="exp-main">
                <small>SIMEC SYSTEM LTD</small>
                <h3>Software Support Engineer</h3>
                <h5>Client: Civil Aviation Authority of Bangladesh (CAAB)</h5>
                <p>
                  Key Ongoing Projects: Managed ICT Support Service for ICT & e-Governance of CAAB (2026 – Ongoing) and Managed Cargo Automation System, CAAB (2026 – Ongoing).
                </p>
                <p>
                  Translate requirements into technical specifications and architecture; perform unit/system testing, debugging, code reviews, Docker-based rollouts, CI/CD, data migration, UAT coordination, documentation, user training, and on-site/remote production support.
                </p>
                <div className="chips">
                  <span>Enterprise ERP</span><span>Java & Spring Boot</span><span>SQL Server</span><span>Docker & CI/CD</span><span>UAT & QA</span><span>ICT & e-Governance</span>
                </div>
              </div>
              <div className="architecture">
                <span>USERS</span><b>↓</b><span>CAAB ERP</span><b>↓</b><span>CARGO / ICT</span>
              </div>
            </div>

            <div className="experience-card">
              <div className="exp-date">
                Oct 2025 <span>—</span> Dec 2025
                <small className="exp-location">Mouchak, Kaliakoir</small>
              </div>
              <div className="exp-main">
                <small>PURBANI GROUP</small>
                <h3>IT Support Intern</h3>
                <h5>Enterprise Network & IT Infrastructure</h5>
                <p>
                  Assisted with enterprise network routing, firewall configuration, and network security monitoring for stable office connectivity. Provided hands-on Windows support, workstation setup, hardware/software troubleshooting, and IT security maintenance to minimize operational downtime.
                </p>
                <div className="chips">
                  <span>Network Routing</span><span>Firewall & Security</span><span>Windows Support</span><span>IT Infrastructure</span><span>Troubleshooting</span>
                </div>
              </div>
              <div className="architecture">
                <span>NETWORK</span><b>↓</b><span>FIREWALL</span><b>↓</b><span>OPERATIONS</span>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section className="section" id="projects">
          <div className="section-head">
            <div>
              <div className="kicker">SELECTED WORK</div>
              <h2>Things I've worked with.</h2>
            </div>
            <div className="live">ENTERPRISE · NETWORKING · EMBEDDED</div>
          </div>
          <div className="projects-grid">
            {/* 01: CAAB ICT & e-Governance (Normal Card + 2 Images Side-by-Side) */}
            <article className="project-card">
              <div
                className="project-art project-shot-art project-dual-art"
                role="button"
                tabIndex={0}
                onClick={() => {
                  setActiveGallery("ict");
                  setZoomedSlideIndex(null);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveGallery("ict");
                    setZoomedSlideIndex(null);
                  }
                }}
              >
                {projectGalleries.ict.slides.map((slide) => (
                  <div key={slide.label} className="project-shot-item">
                    <img
                      src={slide.image}
                      alt={slide.label}
                      className="project-screenshot"
                    />
                    <span className="project-shot-tag">{slide.shortLabel}</span>
                  </div>
                ))}
                <span className="project-shot-badge">
                  <i className="fa-solid fa-expand"></i> Click to Enlarge
                </span>
              </div>
              <div className="project-body">
                <small>01 / ENTERPRISE · E-GOVERNANCE</small>
                <h3>Managed ICT Support Service for ICT & e-Governance of CAAB</h3>
                <p>Working under SIMEC System LTD on managed ICT support, store & inventory analytics, billing, HR/accounting modules, deployment, and e-Governance operations for the Civil Aviation Authority of Bangladesh (CAAB).</p>
                <div className="chips">
                  <span>Java</span><span>Spring Boot</span><span>MS SQL Server</span><span>JasperReports</span><span>Docker</span><span>ICT & e-Governance</span>
                </div>
              </div>
            </article>

            {/* 02: CAAB Cargo Automation System (2 Images Side-by-Side) */}
            <article className="project-card">
              <div
                className="project-art project-shot-art project-dual-art"
                role="button"
                tabIndex={0}
                onClick={() => {
                  setActiveGallery("cargo");
                  setZoomedSlideIndex(null);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveGallery("cargo");
                    setZoomedSlideIndex(null);
                  }
                }}
              >
                {projectGalleries.cargo.slides.map((slide) => (
                  <div key={slide.label} className="project-shot-item">
                    <img
                      src={slide.image}
                      alt={slide.label}
                      className="project-screenshot"
                    />
                    <span className="project-shot-tag">{slide.shortLabel}</span>
                  </div>
                ))}
                <span className="project-shot-badge">
                  <i className="fa-solid fa-expand"></i> Click to Enlarge
                </span>
              </div>
              <div className="project-body">
                <small>02 / ENTERPRISE AUTOMATION</small>
                <h3>Managed Cargo Automation System, CAAB</h3>
                <p>Working under SIMEC System LTD on the development, implementation, maintenance, and operational support of the Managed Cargo Automation System for CAAB (Import/Export Cargo, Billing & Analytics).</p>
                <div className="chips">
                  <span>Enterprise ERP</span><span>Spring Boot</span><span>SQL Tuning</span><span>UAT & Support</span>
                </div>
              </div>
            </article>

            {/* 03: MikroTik Enterprise Network */}
            {/* 03: MikroTik Enterprise Network */}
            <article className="project-card">
              <div className="project-art network-art">
                <span className="project-label">MIKROTIK ROUTEROS · AAA</span>
                <div className="network-badge">
                  <div className="network-icon-wrap">
                    <i className="fa-solid fa-shield-halved"></i>
                  </div>
                  <div className="network-tags">
                    <span>VLAN 20</span>
                    <span>WPA2-ENTERPRISE</span>
                    <span>RADIUS / NPS</span>
                    <span>L7 FILTER</span>
                  </div>
                </div>
              </div>
              <div className="project-body">
                <small>03 / ENTERPRISE NETWORKING</small>
                <h3>MikroTik Enterprise Network (AAA & Content Filtering)</h3>
                <p>
                  Pilot enterprise network built with MikroTik RouterOS featuring VLAN wireless segmentation, RADIUS (AAA) & WPA2-Enterprise via Windows Server NPS, VLAN 20 isolation, firewall, NAT, and Layer-7 content filtering.
                </p>
                <div className="chips">
                  <span>MikroTik RouterOS</span>
                  <span>RADIUS / NPS</span>
                  <span>VLAN</span>
                  <span>Firewall & NAT</span>
                  <span>Layer-7</span>
                </div>
                <a
                  href="https://github.com/mahbub5467?tab=repositories"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  View on GitHub →
                </a>
              </div>
            </article>

            {/* 04: Automatic Hand Sanitizer */}
            <article className="project-card">
              <div className="project-art sanitizer-art">
                <i className="fa-solid fa-pump-medical"></i>
                <span>HC-SR04 ULTRASONIC · D2/D3 · RELAY D8</span>
              </div>
              <div className="project-body">
                <small>04 / AUTOMATION</small>
                <h3>Automatic Hand Sanitizer Machine</h3>
                <p>Built an Arduino Uno-based automated water pump control circuit using an HC-SR04 ultrasonic sensor (pins D2/D3) and relay module (pin D8) with external battery power.</p>
                <div className="chips"><span>Arduino Uno</span><span>C++</span><span>HC-SR04 Ultrasonic</span><span>Relay Module</span></div>
                <a href="https://github.com/mahbub5467?tab=repositories" target="_blank" rel="noopener noreferrer" className="project-link">View on GitHub →</a>
              </div>
            </article>

            {/* 05: Arduino Pedestrian Crossing */}
            <article className="project-card">
              <div className="project-art crossing-art">
                <div className="traffic-light"><i className="red"></i><i className="yellow"></i><i className="green"></i></div>
                <div className="road"></div>
              </div>
              <div className="project-body">
                <small>05 / EMBEDDED SYSTEM</small>
                <h3>Arduino Pedestrian Crossing System</h3>
                <p>Developed an automated traffic and pedestrian crossing controller using Arduino, LEDs, LCD display, and push-button countdown logic.</p>
                <div className="chips"><span>Arduino</span><span>C++</span><span>LCD Display</span><span>Countdown Logic</span></div>
                <a href="https://github.com/mahbub5467?tab=repositories" target="_blank" rel="noopener noreferrer" className="project-link">View on GitHub →</a>
              </div>
            </article>
          </div>
        </section>

        {/* RESEARCH SECTION */}
        <section className="section" id="research">
          <div className="section-head">
            <div>
              <div className="kicker">RESEARCH & PUBLICATIONS</div>
              <h2>Exploring intelligence.</h2>
            </div>
            <div className="research-links">
              <a href="https://scholar.google.com/citations?user=KeUB7-0AAAAJ&hl=en&oi=ao" target="_blank" rel="noopener noreferrer">Google Scholar ↗</a>
              <a href="https://www.researchgate.net/profile/Md-Akash-25" target="_blank" rel="noopener noreferrer">ResearchGate ↗</a>
            </div>
          </div>

          <article className="featured-paper">
            <div className="paper-visual">
              <div className="mri-grid">
                <span></span><span></span><span></span><span></span><span></span><span></span>
              </div>
              <b>SWIN + YOLO</b>
            </div>
            <div className="paper-content">
              <small>ARXIV:2610.35005 · SURGICAL COMPUTER VISION</small>
              <h3>Shifted Window Temporal Transformer for YOLO-Guided Phase Recognition</h3>
              <p>Proposed a Swin Transformer and Temporal Transformer framework integrated with YOLOv11s for real-time surgical instrument detection; achieved 92% phase recognition accuracy, 0.86 macro F1-score, and 0.863 mAP@0.5 on Cholec80.</p>
              <div className="chips">
                <span>Swin Transformer</span><span>Temporal Transformer</span><span>YOLOv11s</span><span>Cholec80</span><span>92% Accuracy</span>
              </div>
            </div>
            <div className="paper-year">2026</div>
          </article>

          <div className="papers-grid">
            <article className="paper-card">
              <span className="paper-index">02</span>
              <small>IEEE XPLORE · CONFERENCE</small>
              <h3>Underwater Image Reconstruction Using a Swin Transformer-Based Generator</h3>
              <p>Developed a Swin Transformer GAN achieving 24.76 dB PSNR and 0.89 SSIM on the EUVP dataset for color, contrast, and haze correction in marine applications.</p>
              <div className="chips"><span>Swin Transformer</span><span>GAN</span><span>24.76 dB PSNR</span><span>0.89 SSIM</span></div>
              <a href="https://www.researchgate.net/publication/404608746_Underwater_Image_Reconstruction_Using_a_Swin_Transformer-Based_Generator_and_PatchGAN_Discriminator" target="_blank" rel="noopener noreferrer">View Publication ↗</a>
            </article>

            <article className="paper-card">
              <span className="paper-index">03</span>
              <small>SPRINGER · JOURNAL</small>
              <h3>Robotics, Artificial Intelligence, and Computer Vision in Dental Implant Surgery</h3>
              <p>Investigated AI-driven planning, computer vision, and robotic-assisted systems for precision, safety, and efficiency in modern implant dentistry.</p>
              <div className="chips"><span>Robotics</span><span>AI</span><span>Computer Vision</span><span>Springer</span></div>
              <a href="https://www.researchgate.net/publication/397909398_Robotics_artificial_intelligence_and_computer_vision_in_dental_implant_surgery_a_systematic_review_of_accuracy_efficiency_and_future_directions" target="_blank" rel="noopener noreferrer">View Publication ↗</a>
            </article>

            <article className="paper-card">
              <span className="paper-index">04</span>
              <small>DOI: 10.1016/J.MEDIA.2024.103092</small>
              <h3>A Novel Dataset of North-Eastern Indian Coins for Machine Learning</h3>
              <p>Curated 2,147 verified images of rare North-Eastern Indian coins (9th century to 1947) for machine learning classification and archaeological research.</p>
              <div className="chips"><span>2,147 Images</span><span>Dataset</span><span>Machine Learning</span><span>Classification</span></div>
              <a href="https://www.researchgate.net/publication/404405112_A_novel_dataset_of_North-Eastern_Indian_coins_for_machine_learning-based_classification" target="_blank" rel="noopener noreferrer">View Publication ↗</a>
            </article>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section className="section" id="skills">
          <div className="section-head">
            <div>
              <div className="kicker">SKILLS & TECHNOLOGIES</div>
              <h2>My technical stack.</h2>
            </div>
          </div>
          <div className="skills-layout">
            <div className="skill-panel">
              <small>PROGRAMMING LANGUAGES</small>
              <div className="skill-chips">
                <span>Java</span><span>Python</span><span>C#</span><span>C++</span><span>C</span><span>JavaScript</span><span>TypeScript</span><span>PHP</span>
              </div>
            </div>
            <div className="skill-panel">
              <small>BACKEND, FRONTEND & APIS</small>
              <div className="skill-chips">
                <span>Spring Boot</span><span>Spring MVC</span><span>Hibernate</span><span>.NET Core</span><span>Node.js</span><span>React.js</span><span>Next.js</span><span>Angular</span><span>JSP</span><span>jQuery</span><span>Bootstrap</span><span>HTML5 / CSS3</span><span>RESTful APIs</span><span>JSON / XML / AJAX</span>
              </div>
            </div>
            <div className="skill-panel">
              <small>DATABASES, REPORTING & DEVOPS</small>
              <div className="skill-chips">
                <span>MS SQL Server</span><span>PostgreSQL</span><span>MySQL</span><span>Oracle</span><span>Stored Procedures</span><span>SQL Tuning</span><span>JasperReports</span><span>GCP</span><span>Docker</span><span>CI/CD</span><span>Git / GitHub / GitLab</span><span>Apache Tomcat</span>
              </div>
            </div>
            <div className="skill-panel">
              <small>AI / ML, TOOLS & COMPETENCIES</small>
              <div className="skill-chips">
                <span>PyTorch</span><span>TensorFlow</span><span>Machine Learning</span><span>Deep Learning</span><span>Computer Vision</span><span>IntelliJ IDEA</span><span>VS Code</span><span>Visual Studio</span><span>Postman</span><span>Linux / Windows / macOS</span><span>Agile / Scrum</span><span>QA & UAT</span><span>Networking & Security</span>
              </div>
            </div>
          </div>
        </section>

        {/* CERTIFICATES SECTION */}
        <section className="section" id="certificates">
          <div className="section-head">
            <div>
              <div className="kicker">CERTIFICATIONS & TRAINING</div>
              <h2>Learning continuously.</h2>
              <p className="section-description">Click any certificate to inspect it in full size or verify credentials.</p>
            </div>
          </div>
          <div className="cert-grid">
            {certificates.map((cert, index) => (
              <article
                key={cert.id}
                className="cert-card certificate-item"
                tabIndex={0}
                role="button"
                onClick={() => {
                  setSelectedCertIndex(index);
                  setIsZoomed(false);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedCertIndex(index);
                    setIsZoomed(false);
                  }
                }}
              >
                <div className="cert-number">{cert.id}</div>
                <div className="cert-icon">
                  <i
                    className={
                      cert.type === "TRAINING"
                        ? "fa-solid fa-brain"
                        : cert.title.includes("SQL")
                        ? "fa-solid fa-database"
                        : "fa-solid fa-award"
                    }
                  ></i>
                </div>
                <div className="cert-content">
                  <small>{cert.type}</small>
                  <h3>{cert.title}</h3>
                  <p>{cert.issuer}</p>
                </div>
                <div className="cert-view">
                  <i className={cert.image ? "fa-solid fa-expand" : "fa-solid fa-circle-info"}></i>{" "}
                  {cert.image ? "View Certificate" : "View Details"}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="section contact" id="contact">
          <div className="contact-inner">
            <div className="kicker">LET'S CONNECT</div>
            <h2>Have an idea? <br /><em>Let's build it.</em></h2>
            <p>Open to enterprise software engineering, full-stack development, and AI/Computer Vision research collaborations.</p>

            <div className="contact-meta">
              <span><i className="fa-solid fa-location-dot"></i> Uttara, Dhaka 1230, Bangladesh</span>
              <span><i className="fa-solid fa-phone"></i> 01793361422 / 01521756704</span>
              <span><i className="fa-solid fa-envelope"></i> mahbub.akashp@gmail.com</span>
            </div>

            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=mahbub.akashp@gmail.com&su=Portfolio%20Contact"
              target="_blank"
              rel="noopener noreferrer"
              className="btn light big"
            >
              Get in touch <span>↗</span>
            </a>
            <div className="socials footer-socials">
              <a href="https://github.com/mahbub5467" target="_blank" rel="noopener noreferrer"><i className="fa-brands fa-github"></i> GitHub</a>
              <a href="https://www.linkedin.com/in/mahbub-hasan-003841395/" target="_blank" rel="noopener noreferrer"><i className="fa-brands fa-linkedin"></i> LinkedIn</a>
              <a href="https://scholar.google.com/citations?user=KeUB7-0AAAAJ&hl=en&oi=ao" target="_blank" rel="noopener noreferrer"><i className="fa-solid fa-graduation-cap"></i> Scholar</a>
              <a href="https://www.researchgate.net/profile/Md-Akash-25" target="_blank" rel="noopener noreferrer"><i className="fa-brands fa-researchgate"></i> ResearchGate</a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer>
        <span>© 2026 Md. Mahbub Hasan Akash</span>
        <span>CODE → INTELLIGENCE</span>
      </footer>

      {/* CERTIFICATE MODAL */}
      {selectedCertIndex !== null && (
        <div className="certificate-modal open">
          <div
            className="certificate-modal-backdrop"
            onClick={() => {
              setSelectedCertIndex(null);
              setIsZoomed(false);
            }}
          ></div>
          <div className="certificate-window">
            <button
              className="certificate-close"
              type="button"
              onClick={() => {
                setSelectedCertIndex(null);
                setIsZoomed(false);
              }}
            >
              <i className="fa-solid fa-xmark"></i>
            </button>
            <div className="certificate-header">
              <div>
                <small>{certificates[selectedCertIndex].issuer}</small>
                <h3>{certificates[selectedCertIndex].title}</h3>
              </div>
              <div className="certificate-status">
                <span>{String(selectedCertIndex + 1).padStart(2, "0")} / {String(certificates.length).padStart(2, "0")}</span>
              </div>
            </div>
            <div className="certificate-viewer">
              <button
                className="certificate-nav certificate-prev"
                type="button"
                onClick={() => {
                  setSelectedCertIndex((prev) => (prev - 1 + certificates.length) % certificates.length);
                  setIsZoomed(false);
                }}
              >
                <i className="fa-solid fa-chevron-left"></i>
              </button>
              <div className="certificate-image-container">
                {certificates[selectedCertIndex].image ? (
                  <img
                    src={certificates[selectedCertIndex].image}
                    alt={certificates[selectedCertIndex].title}
                    className={`certificate-full-image ${isZoomed ? "zoomed" : ""}`}
                    onClick={() => setIsZoomed(!isZoomed)}
                  />
                ) : (
                  <div className="certificate-text-preview">
                    <i className="fa-solid fa-award"></i>
                    <h4>{certificates[selectedCertIndex].title}</h4>
                    <p>{certificates[selectedCertIndex].issuer}</p>
                    <small>{certificates[selectedCertIndex].details}</small>
                  </div>
                )}
              </div>
              <button
                className="certificate-nav certificate-next"
                type="button"
                onClick={() => {
                  setSelectedCertIndex((prev) => (prev + 1) % certificates.length);
                  setIsZoomed(false);
                }}
              >
                <i className="fa-solid fa-chevron-right"></i>
              </button>
            </div>
            {certificates[selectedCertIndex].verifyUrl && (
              <div className="certificate-footer">
                <span>
                  <i className="fa-solid fa-circle-check"></i>
                  Credential ID: {certificates[selectedCertIndex].credentialId}
                </span>
                <a
                  href={certificates[selectedCertIndex].verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="verify-cert-link"
                >
                  Verify on HackerRank ↗
                </a>
              </div>
            )}
          </div>
        </div>
      )}

      {/* PROJECT SCREENSHOT GALLERY MODAL (2 IMAGES SIDE-BY-SIDE TOGETHER) */}
      {activeGallery !== null && (
        <div className="certificate-modal open">
          <div
            className="certificate-modal-backdrop"
            onClick={() => {
              setActiveGallery(null);
              setZoomedSlideIndex(null);
            }}
          ></div>
          <div className="certificate-window dual-gallery-window">
            <button
              className="certificate-close"
              type="button"
              onClick={() => {
                setActiveGallery(null);
                setZoomedSlideIndex(null);
              }}
            >
              <i className="fa-solid fa-xmark"></i>
            </button>

            <div className="certificate-header">
              <div>
                <small>{projectGalleries[activeGallery].subtitle}</small>
                <h3>{projectGalleries[activeGallery].title}</h3>
              </div>
              <div className="certificate-status">
                <span>02 SCREENSHOTS</span>
              </div>
            </div>

            <div className="certificate-image-container dual-gallery-body">
              <div className="dual-gallery-grid">
                {projectGalleries[activeGallery].slides.map((slide, idx) => {
                  const isThisZoomed = zoomedSlideIndex === idx;
                  const isHidden = zoomedSlideIndex !== null && !isThisZoomed;
                  if (isHidden) return null;

                  return (
                    <div
                      key={slide.label}
                      className={`dual-gallery-card ${isThisZoomed ? "is-zoomed" : ""}`}
                    >
                      <div className="dual-gallery-img-wrap">
                        <img
                          src={slide.image}
                          alt={slide.label}
                          onClick={() => setZoomedSlideIndex(isThisZoomed ? null : idx)}
                        />
                      </div>
                      <div className="dual-gallery-caption">
                        <span>{slide.label}</span>
                        <small>{isThisZoomed ? "Click image to show both" : "Click to enlarge"}</small>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="certificate-footer">
              <span>
                <i className="fa-solid fa-images"></i>
                {zoomedSlideIndex !== null
                  ? "Viewing enlarged screenshot · Click image to return to dual view"
                  : "Showing both system views side-by-side · Click either image to enlarge"}
              </span>
              {zoomedSlideIndex !== null && (
                <button type="button" onClick={() => setZoomedSlideIndex(null)}>
                  Show Both Views
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TERMINAL MODAL */}
      {isTerminalOpen && (
        <div
          className="terminal-modal open"
          onClick={(e) => e.target.classList.contains("terminal-modal") && setIsTerminalOpen(false)}
        >
          <div className="terminal-window">
            <button id="closeTerminal" className="terminal-close" type="button" onClick={() => setIsTerminalOpen(false)}>×</button>
            <div className="terminal-head">
              <div className="terminal-title">
                <span className="terminal-dot"></span>
                <span>mahbub@portfolio:~$</span>
              </div>
              <small>interactive terminal</small>
            </div>
            <div id="terminalOutput" className="terminal-output" ref={terminalOutputRef}>
              {terminalLogs.map((log, index) => (
                <div key={index} className="terminal-line">
                  {log.type === "welcome" ? (
                    <p className="terminal-welcome">{log.text}</p>
                  ) : (
                    <>
                      <div className="terminal-command">$ {log.cmd}</div>
                      <div className="terminal-response">{log.res}</div>
                    </>
                  )}
                </div>
              ))}
            </div>
            <div className="terminal-input">
              <span className="terminal-prompt">$</span>
              <input
                ref={terminalInputRef}
                type="text"
                value={commandInput}
                onChange={(e) => setCommandInput(e.target.value)}
                onKeyDown={handleCommandSubmit}
                placeholder="type a command..."
                autoFocus
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}