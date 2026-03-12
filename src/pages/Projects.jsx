import './Projects.css';

// ── Add your real projects here ──
const projects = [
  {
    id: 1,
    title: 'Turtle Shell Banking Portal',
    description:
      'A secure international payment portal built with Node.js, Express, MongoDB Atlas and React. Implements bcrypt hashing, JWT authentication, HTTPS, rate limiting and OWASP security principles.',
    tags: ['React', 'Node.js', 'MongoDB', 'Security', 'HTTPS'],
    // Replace with your actual GitHub repo link
    github: 'https://github.com/Francois05112002',
    // Replace with live link when deployed, or remove
    live: null,
  },
  {
    id: 2,
    title: 'Budgey — Budget Tracker App',
    description:
      'An Android budgeting application built to help users track income and expenses. Analysed with MobSF for mobile security vulnerabilities.',
    tags: ['Android', 'Java', 'MobSF', 'Mobile Security'],
    github: 'https://github.com/Francois05112002',
    live: null,
  },
  {
    id: 3,
    title: 'Iris Flower Classification',
    description:
      'A machine learning project that classifies iris flowers using Python and scikit-learn. Demonstrates data preprocessing, model training and evaluation.',
    tags: ['Python', 'Machine Learning', 'scikit-learn'],
    github: 'https://github.com/Francois05112002',
    live: null,
  },
  // ── Add more projects below this line ──
];

export default function Projects() {
  return (
    <main className="section projects-page">

      <h2 className="section-title">My Projects</h2>
      <div className="section-underline" />

      <p className="projects-intro">
        A collection of university and personal projects — each one a
        step forward in my development journey.
      </p>

      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-card">

            {/* ── Image Placeholder ── */}
            <div className="img-placeholder project-img-placeholder">
              📷 Project screenshot goes here
            </div>

            <div className="project-content">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>

              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="project-tag">{tag}</span>
                ))}
              </div>

              <div className="project-links">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline"
                  >
                    GitHub
                  </a>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    Live Demo
                  </a>
                )}
              </div>
            </div>

          </div>
        ))}
      </div>

    </main>
  );
}
