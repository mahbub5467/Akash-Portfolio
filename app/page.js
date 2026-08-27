"use client";

import { useState, useEffect, useRef } from "react";

export default function Home() {
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [terminalLogs, setTerminalLogs] = useState([
    { type: "welcome", text: "Welcome to Mahbub's portfolio.\nType help to see available commands." }
  ]);
  const [commandInput, setCommandInput] = useState("");
  const [selectedCertIndex, setSelectedCertIndex] = useState(null);
  const [isZoomed, setIsZoomed] = useState(false);

  const cursorRef = useRef(null);
  const cursorRingRef = useRef(null);
  const terminalInputRef = useRef(null);
  const terminalOutputRef = useRef(null);

  const certificates = [
    {
      id: "01",
      title: "Introduction to Data Science",
      issuer: "Simplilearn SkillUp",
      image: "/resources/images/data-science.png"
    },
    {
      id: "02",
      title: "SQL Analytics & BI on Databricks",
      issuer: "Databricks · Simplilearn SkillUp",
      image: "/resources/images/databricks.png"
    },
    {
      id: "03",
      title: "Full Stack Developer",
      issuer: "Simplilearn SkillUp",
      image: "/resources/images/full-stack.png"
    },
    {
      id: "04",
      title: "Software Development",
      issuer: "Simplilearn SkillUp",
      image: "/resources/images/software-development.png"
    }
  ];

  const commands = {
    help: "commands: about · experience · projects · research · skills · contact · github",
    about: "Md. Mahbub Hasan Akash — Software Developer & AI Researcher.",
    experience: "Software Support Engineer @ SIMEC System Ltd. — CAAB Enterprise ERP software.",
    projects: "Management System · Grading System · Pedestrian Crossing · Automatic Hand Sanitizer · School Management System.",
    research: "Lightweight Vision Transformer-Based U-Net · Swin Transformer · PatchGAN · Medical AI · Computer Vision.",
    skills: "Java · Spring Boot · Python · PyTorch · Computer Vision · Microsoft SQL · JavaScript · C/C++",
    contact: "Use the Contact section to connect.",
    github: "https://github.com/mahbub5467"
  };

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
            <small>Software Developer · AI Researcher</small>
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
              SOFTWARE DEVELOPER · AI RESEARCHER
            </div>
            <h1>
              Building <br /> software. <br />
              <span className="gradient-text">Teaching machines.</span>
            </h1>
            <p className="hero-description">
              Software developer working on enterprise systems and exploring intelligent solutions through computer vision, deep learning and research.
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
                <img src="/resources/images/profile.jpg" alt="Md. Mahbub Hasan Akash" className="profile-image" />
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
            <p>From software engineering to artificial intelligence and research.</p>
          </div>
          <div className="journey-grid">
            <a href="#experience" className="path-card">
              <div className="path-number">01</div>
              <div className="path-icon"><i className="fa-solid fa-code"></i></div>
              <div>
                <small>ENGINEERING</small>
                <h3>Software Engineering</h3>
                <p>Building enterprise software, backend systems and scalable solutions.</p>
              </div>
              <span className="path-arrow">→</span>
            </a>
            <a href="#research" className="path-card">
              <div className="path-number">02</div>
              <div className="path-icon ai"><i className="fa-solid fa-brain"></i></div>
              <div>
                <small>INTELLIGENCE</small>
                <h3>AI & Computer Vision</h3>
                <p>Deep learning, computer vision, medical imaging and intelligent systems.</p>
              </div>
              <span className="path-arrow">→</span>
            </a>
          </div>
        </section>

        {/* ABOUT DETAILS SECTION */}
        <section className="section split" id="about-details">
          <div>
            <div className="kicker">ABOUT ME</div>
            <h2>Software engineer <br /><em>with a research mindset.</em></h2>
          </div>
          <div className="about-content">
            <p className="copy">
              I am Md. Mahbub Hasan Akash, a software developer and AI researcher interested in building practical software systems and intelligent solutions.
            </p>
            <p className="copy">
              Currently working as a Software Support Engineer at SIMEC System Ltd., where I am directly connected with the development and support of the Civil Aviation Authority Bangladesh enterprise ERP ecosystem.
            </p>
            <div className="chips">
              <span>Java</span><span>Spring Boot</span><span>Python</span><span>PyTorch</span>
              <span>Computer Vision</span><span>Machine Learning</span><span>SQL</span><span>JavaScript</span>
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
          <div className="education-card">
            <div className="education-logo">
              <img src="/resources/images/IUBAT.png" alt="IUBAT" />
            </div>
            <div className="education-content">
              <small>BACHELOR'S DEGREE · 2026</small>
              <h3>B.Sc. in Computer Science & Engineering</h3>
              <p className="university">IUBAT — International University of Business Agriculture and Technology</p>
              <p className="education-status"><i className="fa-solid fa-circle-check"></i> Graduated: 2026</p>
              <div className="chips">
                <span>Computer Science</span><span>Software Engineering</span><span>Artificial Intelligence</span><span>Research</span>
              </div>
            </div>
            <div className="education-year">2026</div>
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
          <div className="experience-card">
            <div className="exp-date">Feb, 2026 <span>—</span> PRESENT</div>
            <div className="exp-main">
              <small>SIMEC SYSTEM LTD.</small>
              <h3>Software Support Engineer</h3>
              <h5>ICT & e-Governance of CAAB</h5>
              <p>Civil Aviation Authority Bangladesh Enterprise ERP</p>
              <p>Connected with the development, support and operational ecosystem of a large-scale enterprise ERP solution used across CAAB.</p>
              <div className="chips">
                <span>Enterprise ERP</span><span>Java</span><span>Spring Boot</span><span>Database</span><span>Software Support</span>
              </div>
            </div>
            <div className="architecture">
              <span>USERS</span><b>↓</b><span>ERP</span><b>↓</b><span>SYSTEM</span>
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section className="section" id="projects">
          <div className="section-head">
            <div>
              <div className="kicker">SELECTED WORK</div>
              <h2>Things I've built.</h2>
            </div>
            <div className="live">SOFTWARE · SYSTEMS · AUTOMATION</div>
          </div>
          <div className="projects-grid">
            <article className="project-card project-featured">
              <div className="project-art gpf-art">
                <span className="project-label">JAVA · SPRING BOOT</span>
                <div className="terminal-art">
                  <div><span className="green">$</span> java -jar gpf-system.jar</div>
                  <small>Initializing modules...</small>
                  <small>Loading database...</small>
                  <small className="success">System ready.</small>
                </div>
              </div>
              <div className="project-body">
                <small>01 / SOFTWARE</small>
                <h3>Management System</h3>
                <p>A comprehensive web application for managing Government Provident Fund Calculator. CAAB (Technical) E-library. Training Module.</p>
                <div className="chips">
                  <span>Java</span><span>Spring Boot</span><span>Spring Security</span><span>Microsoft SQL Server</span>
                </div>
                <a href="https://github.com/mahbub5467" target="_blank" rel="noopener noreferrer" className="project-link">View on GitHub →</a>
              </div>
            </article>

            <article className="project-card">
              <div className="project-art grading-art">
                <span className="big-symbol">A+</span>
                <div className="code-lines">GPA = 3.85<br />Grade = A+<br />Result = PASS</div>
              </div>
              <div className="project-body">
                <small>02 / SOFTWARE</small>
                <h3>Grading System</h3>
                <p>A console-based system to manage student grades and calculate GPA.</p>
                <div className="chips"><span>C</span><span>Algorithms</span><span>File Handling</span></div>
                <a href="https://github.com/mahbub5467?tab=repositories" target="_blank" rel="noopener noreferrer" className="project-link">View on GitHub →</a>
              </div>
            </article>

            <article className="project-card">
              <div className="project-art crossing-art">
                <div className="traffic-light"><i className="red"></i><i className="yellow"></i><i className="green"></i></div>
                <div className="road"></div>
              </div>
              <div className="project-body">
                <small>03 / EMBEDDED SYSTEM</small>
                <h3>Pedestrian Crossing</h3>
                <p>Smart pedestrian crossing system using Arduino with automatic signal control.</p>
                <div className="chips"><span>Arduino</span><span>C++</span><span>Sensors</span></div>
                <a href="https://github.com/mahbub5467?tab=repositories" target="_blank" rel="noopener noreferrer" className="project-link">View on GitHub →</a>
              </div>
            </article>

            <article className="project-card">
              <div className="project-art sanitizer-art">
                <i className="fa-solid fa-pump-medical"></i>
                <span>SENSOR ACTIVE</span>
              </div>
              <div className="project-body">
                <small>04 / AUTOMATION</small>
                <h3>Automatic Hand Sanitizer</h3>
                <p>Touchless hand sanitizer dispenser using IR sensor and automatic liquid control.</p>
                <div className="chips"><span>Arduino</span><span>C++</span><span>IR Sensor</span></div>
                <a href="https://github.com/mahbub5467?tab=repositories" target="_blank" rel="noopener noreferrer" className="project-link">View on GitHub →</a>
              </div>
            </article>

            <article className="project-card">
              <div className="project-art school-art">
                <span className="project-label">SCHOOL · MANAGEMENT</span>
                <div className="school-dashboard">
                  <div className="dashboard-line"><span>Students</span><strong>1280</strong></div>
                  <div className="dashboard-line"><span>Teachers</span><strong>86</strong></div>
                  <div className="dashboard-line"><span>Classes</span><strong>32</strong></div>
                  <div className="dashboard-status">SYSTEM ONLINE</div>
                </div>
              </div>
              <div className="project-body">
                <small>05 / SOFTWARE</small>
                <h3>School Management System</h3>
                <p>A school management application designed to simplify academic and administrative operations, including student, teacher and school-related information management.</p>
                <div className="chips"><span>Express.js</span><span>React.js</span><span>Node.js</span><span>MongoDB</span></div>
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
              <b>MRI / AI</b>
            </div>
            <div className="paper-content">
              <small>BECITHCON 2026 ·</small>
              <h3>Lightweight Vision Transformer-Based U-Net for Brain Tumor Segmentation from MRI</h3>
              <p>Lightweight transformer-based U-Net architecture for brain tumor segmentation from MRI images.</p>
              <div className="chips">
                <span>Vision Transformer</span><span>U-Net</span><span>Deep Learning</span><span>Medical AI</span>
              </div>
            </div>
            <div className="paper-year">2026</div>
          </article>

          <div className="papers-grid">
            <article className="paper-card">
              <span className="paper-index">02</span>
              <small>ICCIT 2025 · CONFERENCE</small>
              <h3>Underwater Image Reconstruction Using a Swin Transformer-Based Generator and PatchGAN Discriminator</h3>
              <p>Transformer-based underwater image reconstruction using Swin Transformer and PatchGAN.</p>
              <div className="chips"><span>Swin Transformer</span><span>PatchGAN</span><span>Deep Learning</span></div>
              <a href="https://www.researchgate.net/publication/404608746_Underwater_Image_Reconstruction_Using_a_Swin_Transformer-Based_Generator_and_PatchGAN_Discriminator" target="_blank" rel="noopener noreferrer">ResearchGate ↗</a>
            </article>

            <article className="paper-card">
              <span className="paper-index">03</span>
              <small>JOURNAL · 2025</small>
              <h3>Robotics, Artificial Intelligence, and Computer Vision in Dental Implant Surgery</h3>
              <p>Systematic review of accuracy, efficiency and future directions.</p>
              <div className="chips"><span>Robotics</span><span>AI</span><span>Computer Vision</span></div>
              <a href="https://www.researchgate.net/publication/397909398_Robotics_artificial_intelligence_and_computer_vision_in_dental_implant_surgery_a_systematic_review_of_accuracy_efficiency_and_future_directions" target="_blank" rel="noopener noreferrer">ResearchGate ↗</a>
            </article>

            <article className="paper-card">
              <span className="paper-index">04</span>
              <small>DATA IN BRIEF · 2026</small>
              <h3>A Novel Dataset of North-Eastern Indian Coins for Machine Learning-Based Classification</h3>
              <p>Dataset focused on machine learning based coin classification.</p>
              <div className="chips"><span>Dataset</span><span>Machine Learning</span><span>Classification</span></div>
              <a href="https://www.researchgate.net/publication/404405112_A_novel_dataset_of_North-Eastern_Indian_coins_for_machine_learning-based_classification" target="_blank" rel="noopener noreferrer">ResearchGate ↗</a>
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
              <small>LANGUAGES</small>
              <div className="skill-chips">
                <span>Java</span><span>C</span><span>C++</span><span>JavaScript</span><span>SQL</span><span>CSS</span><span>HTML</span><span>JSP</span>
              </div>
            </div>
            <div className="skill-panel">
              <small>FRAMEWORKS & LIBRARIES</small>
              <div className="skill-chips">
                <span>Spring Boot</span><span>Spring MVC</span><span>Spring Data JPA</span><span>Spring Security</span><span>Hibernate</span><span>Bootstrap</span><span>jQuery</span><span>TensorFlow</span><span>PyTorch</span>
              </div>
            </div>
            <div className="skill-panel">
              <small>TOOLS & PLATFORMS</small>
              <div className="skill-chips">
                <span>Git</span><span>GitHub</span><span>MySQL</span><span>SQL Server</span><span>Microsoft SQL</span><span>PostgreSQL</span><span>VS Code</span><span>Postman</span><span>Arduino IDE</span><span>Google Colab</span><span>Docker</span>
              </div>
            </div>
            <div className="skill-panel">
              <small>CORE COMPETENCIES</small>
              <div className="competencies">
                <div><i className="fa-solid fa-puzzle-piece"></i> Problem Solving</div>
                <div><i className="fa-solid fa-layer-group"></i> System Design</div>
                <div><i className="fa-solid fa-brain"></i> AI & ML</div>
                <div><i className="fa-solid fa-flask"></i> Research</div>
              </div>
            </div>
          </div>
        </section>

        {/* CERTIFICATES SECTION */}
        <section className="section" id="certificates">
          <div className="section-head">
            <div>
              <div className="kicker">CERTIFICATIONS</div>
              <h2>Learning continuously.</h2>
              <p className="section-description">Click any certificate to view it in full size.</p>
            </div>
          </div>
          <div className="cert-grid">
            {certificates.map((cert, index) => (
              <article
                key={cert.id}
                className="cert-card certificate-item"
                tabIndex={0}
                role="button"
                onClick={() => setSelectedCertIndex(index)}
              >
                <div className="cert-number">{cert.id}</div>
                <div className="cert-icon"><i className="fa-solid fa-code"></i></div>
                <div className="cert-content">
                  <small>CERTIFICATE</small>
                  <h3>{cert.title}</h3>
                  <p>{cert.issuer}</p>
                </div>
                <div className="cert-view"><i className="fa-solid fa-expand"></i> View Certificate</div>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="section contact" id="contact">
          <div className="contact-inner">
            <div className="kicker">LET'S CONNECT</div>
            <h2>Have an idea? <br /><em>Let's build it.</em></h2>
            <p>Open to software engineering, AI research and interesting technology projects.</p>
            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=mahbub.akashp@gmail.com&su=Portfolio%20Contact" target="_blank" rel="noopener noreferrer" className="btn light big">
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
          <div className="certificate-modal-backdrop" onClick={() => setSelectedCertIndex(null)}></div>
          <div className="certificate-window">
            <button className="certificate-close" type="button" onClick={() => { setSelectedCertIndex(null); setIsZoomed(false); }}>
              <i className="fa-solid fa-xmark"></i>
            </button>
            <div className="certificate-header">
              <div>
                <small>CERTIFICATE</small>
                <h3>{certificates[selectedCertIndex].title}</h3>
              </div>
              <div className="certificate-status">
                <span>{String(selectedCertIndex + 1).padStart(2, "0")} / {String(certificates.length).padStart(2, "0")}</span>
              </div>
            </div>
            <div className="certificate-viewer">
              <button className="certificate-nav certificate-prev" type="button" onClick={() => setSelectedCertIndex((prev) => (prev - 1 + certificates.length) % certificates.length)}>
                <i className="fa-solid fa-chevron-left"></i>
              </button>
              <div className="certificate-image-container">
                <img
                  src={certificates[selectedCertIndex].image}
                  alt={certificates[selectedCertIndex].title}
                  className={`certificate-full-image ${isZoomed ? "zoomed" : ""}`}
                  onClick={() => setIsZoomed(!isZoomed)}
                />
              </div>
              <button className="certificate-nav certificate-next" type="button" onClick={() => setSelectedCertIndex((prev) => (prev + 1) % certificates.length)}>
                <i className="fa-solid fa-chevron-right"></i>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TERMINAL MODAL */}
      {isTerminalOpen && (
        <div className="terminal-modal open" onClick={(e) => e.target.classList.contains("terminal-modal") && setIsTerminalOpen(false)}>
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