import './Skills.css';

// ── Add or remove skills from these lists as needed ──
const skillCategories = [
  {
    title: 'Languages',
    skills: ['Python', 'JavaScript', 'Java', 'C#', 'HTML', 'CSS'],
  },
  {
    title: 'Frameworks & Libraries',
    skills: ['React', 'Node.js', 'Express', 'Vite'],
  },
  {
    title: 'Tools & Platforms',
    skills: ['Git', 'GitHub', 'VS Code', 'MongoDB', 'Vercel'],
  },
  {
    title: 'Security',
    skills: ['Input Validation', 'SSL/HTTPS', 'OWASP Principles', 'npm Audit'],
  },
];

export default function Skills() {
  return (
    <main className="section skills-page">

      <h2 className="section-title">My Skills</h2>
      <div className="section-underline" />

      <p className="skills-intro">
        A snapshot of the technologies and tools I work with —
        continuously growing with every project.
      </p>

      <div className="skills-grid">
        {skillCategories.map((category) => (
          <div key={category.title} className="skill-card">
            <h3 className="skill-card-title">{category.title}</h3>
            <div className="skill-tags">
              {category.skills.map((skill) => (
                <span key={skill} className="skill-tag">{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* ── Tools Image Placeholder ── */}
      <div className="skills-image-row">
        <div className="img-placeholder tools-placeholder">
          📷 Image of your workspace / setup goes here
        </div>
      </div>

    </main>
  );
}