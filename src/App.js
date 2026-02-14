import logo from './logo.svg';
import './App.css';
import image from './assets/rohit3.jpg';
function App() {
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow-sm">
        <div className="container">
          <a className="navbar-brand d-flex align-items-center" href="#home">
            <img src={logo} alt="logo" style={{ height: 30, marginRight: 8 }} />
            Rohit's Portfolio
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarsExample"
            aria-controls="navbarsExample"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>

          <div className="collapse navbar-collapse" id="navbarsExample">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <a className="nav-link active" aria-current="page" href="#home">
                  Home
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#projects">
                  Projects
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#about">
                  About
                </a>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link"
                  href="https://github.com/yourusername"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <header id="home" className="App-header">
        <div className="hero-overlay" />
        <div className="hero-shapes" aria-hidden="true">
          <svg className="shape shape-1" width="400" height="400" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="200" cy="200" r="200" fill="rgba(37,99,235,0.12)" />
          </svg>
          <svg className="shape shape-2" width="300" height="300" viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="300" height="300" rx="40" fill="rgba(80,102,255,0.08)" />
          </svg>
        </div>

        <div className="container text-white">
          <div className="row align-items-center">

            
            <div className="col-12 col-md-6 text-center">
              <img
                src={image}
                alt="Rohit"
                className="img-fluid rounded-circle landing-img animate"
                style={{ maxWidth: 300 }}
              />
            </div>

            <div className="col-12 col-md-6 text-center text-md-start">
              <div className="role-badge animate-fade-up">Frontend Developer</div>
              <h1 className="display-5 fw-bold animate-fade-up">Hi — I'm Rohit</h1>
              <p className="lead animate-fade-up delay-200">I build scalable web applications and enterprise frontends using React, TypeScript and SPFx. I focus on performance, reusability and clean design.</p>

              <div className="d-flex flex-wrap gap-2 mb-3 animate-fade-up delay-200">
                <a className="contact-chip btn btn-sm btn-outline-light" href="mailto:rohitbora178@gmail.com">rohitbora178@gmail.com</a>
                <span className="contact-chip btn btn-sm btn-outline-light">Pune, Maharashtra, India</span>
              </div>

              <div className="cta-group animate-fade-up delay-200">
                <a className="btn btn-primary btn-lg me-3" href="#projects">See projects</a>
              </div>
            </div>


          </div>

  
        </div>
      </header>

      <section id="projects" className="py-5">
        <div className="container">
          <h2 className="mb-4">Projects</h2>
          <div className="row g-4">
            <div className="col-12 col-md-6 col-lg-4">
              <div className="card h-100 project-card">
                <div className="card-body">
                  <h5 className="card-title">Project One</h5>
                  <p className="card-text">Short description of project one.</p>
                  <button
                    type="button"
                    className="btn btn-outline-primary btn-sm"
                    onClick={() => window.open('https://github.com/yourusername/project-one', '_blank')}
                  >
                    View
                  </button>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-6 col-lg-4">
              <div className="card h-100 project-card">
                <div className="card-body">
                  <h5 className="card-title">Project Two</h5>
                  <p className="card-text">Short description of project two.</p>
                  <button
                    type="button"
                    className="btn btn-outline-primary btn-sm"
                    onClick={() => window.open('https://github.com/yourusername/project-two', '_blank')}
                  >
                    View
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="py-5 bg-white">
        <div className="container">
          <h2 className="mb-4">Skills</h2>
          <div className="row g-3">
            {/* Core skills first */}
            <div className="col-6 col-sm-4 col-md-3">
              <div className="skill-badge d-flex align-items-center">
                <i className="devicon-react-original colored skill-icon me-2" />
                <span>React</span>
              </div>
            </div>

            <div className="col-6 col-sm-4 col-md-3">
              <div className="skill-badge d-flex align-items-center">
                <i className="devicon-javascript-plain colored skill-icon me-2" />
                <span>JavaScript</span>
              </div>
            </div>

            <div className="col-6 col-sm-4 col-md-3">
              <div className="skill-badge d-flex align-items-center">
                <i className="devicon-typescript-plain colored skill-icon me-2" />
                <span>TypeScript</span>
              </div>
            </div>

            <div className="col-6 col-sm-4 col-md-3">
              <div className="skill-badge d-flex align-items-center">
                <i className="devicon-redux-original colored skill-icon me-2" />
                <span>Redux Toolkit</span>
              </div>
            </div>

            <div className="col-6 col-sm-4 col-md-3">
              <div className="skill-badge d-flex align-items-center">
                <i className="bi bi-file-earmark-code skill-icon me-2" />
                <span>SPFx</span>
              </div>
            </div>

            <div className="col-6 col-sm-4 col-md-3">
              <div className="skill-badge d-flex align-items-center">
                <i className="devicon-nodejs-plain colored skill-icon me-2" />
                <span>Node.js</span>
              </div>
            </div>

            <div className="col-6 col-sm-4 col-md-3">
              <div className="skill-badge d-flex align-items-center">
                <i className="bi bi-file-earmark-text skill-icon me-2" />
                <span>REST APIs</span>
              </div>
            </div>

            {/* Other skills */}
            <div className="col-6 col-sm-4 col-md-3">
              <div className="skill-badge d-flex align-items-center">
                <i className="devicon-html5-plain colored skill-icon me-2" />
                <span>HTML5</span>
              </div>
            </div>

            <div className="col-6 col-sm-4 col-md-3">
              <div className="skill-badge d-flex align-items-center">
                <i className="devicon-css3-plain colored skill-icon me-2" />
                <span>CSS3</span>
              </div>
            </div>

            <div className="col-6 col-sm-4 col-md-3">
              <div className="skill-badge d-flex align-items-center">
                <i className="devicon-tailwindcss-plain colored skill-icon me-2" />
                <span>Tailwind</span>
              </div>
            </div>

            <div className="col-6 col-sm-4 col-md-3">
              <div className="skill-badge d-flex align-items-center">
                <i className="devicon-bootstrap-plain colored skill-icon me-2" />
                <span>Bootstrap</span>
              </div>
            </div>

            <div className="col-6 col-sm-4 col-md-3">
              <div className="skill-badge d-flex align-items-center">
                <i className="bi bi-palette skill-icon me-2" />
                <span>Material UI</span>
              </div>
            </div>

            <div className="col-6 col-sm-4 col-md-3">
              <div className="skill-badge d-flex align-items-center">
                <i className="bi bi-flower1 skill-icon me-2" />
                <span>Fluent UI</span>
              </div>
            </div>

            <div className="col-6 col-sm-4 col-md-3">
              <div className="skill-badge d-flex align-items-center">
                <i className="devicon-nextjs-original colored skill-icon me-2" />
                <span>Next.js (familiar)</span>
              </div>
            </div>

            <div className="col-6 col-sm-4 col-md-3">
              <div className="skill-badge d-flex align-items-center">
                <i className="bi bi-robot skill-icon me-2" />
                <span>Microsoft Copilot / Azure OpenAI</span>
              </div>
            </div>

            <div className="col-6 col-sm-4 col-md-3">
              <div className="skill-badge d-flex align-items-center">
                <i className="bi bi-git skill-icon me-2" />
                <span>Git</span>
              </div>
            </div>

            <div className="col-6 col-sm-4 col-md-3">
              <div className="skill-badge d-flex align-items-center">
                <i className="bi bi-journal-text skill-icon me-2" />
                <span>Jest / Testing Library</span>
              </div>
            </div>

            <div className="col-6 col-sm-4 col-md-3">
              <div className="skill-badge d-flex align-items-center">
                <i className="bi bi-pencil-square skill-icon me-2" />
                <span>Figma</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-5 bg-light">
        <div className="container">
          <h2 className="mb-3">About</h2>

          <div className="row g-4 align-items-center">
            <div className="col-12 col-md-7">
              <div className="about-card p-4 shadow-sm">
                <p className="mb-3">
                  Rohit Subhash Bora — Frontend Developer focused on building scalable enterprise and consumer applications using React, TypeScript, Redux Toolkit and SPFx. I build reusable component architecture, optimize frontend performance and integrate AI-powered features where useful.
                </p>

                <ul className="list-unstyled mb-3">
                  <li>• Built SharePoint web parts and Teams-integrated dashboards using SPFx.</li>
                  <li>• Implemented REST API integrations and realtime features for social apps.</li>
                  <li>• Wrote unit tests with Jest and React Testing Library; improved mobile responsiveness.</li>
                </ul>

                <div className="d-flex gap-2 flex-wrap">
                  <a className="btn btn-outline-primary btn-sm" href="#projects">See projects</a>
                  <a className="btn btn-outline-secondary btn-sm" href="/resume.pdf" target="_blank" rel="noopener noreferrer">Download CV</a>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-5">
              <div className="p-3">
                <h5 className="mb-3">Highlights</h5>
                <ul className="list-unstyled highlight-list mb-4">
                  <li className="highlight-item">SPFx web parts and Teams apps</li>
                  <li className="highlight-item">AI integrations (Microsoft Copilot / Azure OpenAI)</li>
                  <li className="highlight-item">Reusable component libraries & performance tuning</li>
                </ul>

                <h6 className="mb-2">Core tools</h6>
                <div className="d-flex flex-wrap gap-2">
                  <span className="skill-chip">React</span>
                  <span className="skill-chip">TypeScript</span>
                  <span className="skill-chip">Redux Toolkit</span>
                  <span className="skill-chip">SPFx</span>
                  <span className="skill-chip">Material UI</span>
                  <span className="skill-chip">Tailwind</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-dark text-light py-3">
        <div className="container text-center">
          <div className="mb-2">
            <a
              className="btn btn-outline-light btn-sm me-2 social-hover"
              href="https://www.facebook.com/rohitbora178"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <i className="bi bi-facebook" />
            </a>

            <a
              className="btn btn-outline-light btn-sm me-2 social-hover"
              href="https://x.com/rohitbora178"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
            >
              <i className="bi bi-twitter" />
            </a>

            <a
              className="btn btn-outline-light btn-sm me-2 social-hover"
              href="https://www.instagram.com/rohitbora178/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <i className="bi bi-instagram" />
            </a>

            <a
              className="btn btn-outline-light btn-sm social-hover"
              href="https://www.linkedin.com/in/rohit-bora-21539a277/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <i className="bi bi-linkedin" />
            </a>
          </div>
          <small>© {new Date().getFullYear()} Rohit — Built with React</small>
        </div>
      </footer>
    </>
  );
}

export default App;
