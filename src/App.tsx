import './App.css'

type Project = {
  title: string
  desc: string
  tech: string[]
  repo: string
  demo?: string
}

const PROJECTS: Project[] = [
  {
    title: 'Project Title',
    desc: 'Short description of the project and the problem it solves.',
    tech: ['Python', 'Flask', 'React'],
    repo: '<your-repo-link>',
    demo: '<your-demo-link>',
  },
]

const SKILLS: string[] = [
  'Python',
  'JavaScript',
  'TypeScript',
  'React',
  'Flask',
  'REST APIs',
  'PyTorch',
  'TensorFlow',
  'YOLO',
  'EasyOCR',
]

function App() {
  return (
    <main className="portfolio">
      <section id="hero" className="hero">
        <h1>Hailly Benavidez</h1>
        <p className="subtitle">AI/ML Engineer &amp; Full Stack Developer</p>
      </section>

      <section id="projects">
        <h2>Projects</h2>
        <div className="project-grid">
          {PROJECTS.map((project) => (
            <article key={project.title} className="project-card">
              <h3>{project.title}</h3>
              <p>{project.desc}</p>
              <ul className="tag-list">
                {project.tech.map((item) => (
                  <li key={item} className="tag">
                    {item}
                  </li>
                ))}
              </ul>
              <div className="project-links">
                <a href={project.repo} target="_blank" rel="noreferrer">
                  Repo
                </a>
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noreferrer">
                    Demo
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="skills">
        <h2>Skills</h2>
        <ul className="tag-list">
          {SKILLS.map((skill) => (
            <li key={skill} className="tag">
              {skill}
            </li>
          ))}
        </ul>
      </section>

      <section id="contact" className="contact">
        <h2>Contact</h2>
        <div className="contact-links">
          <a href="mailto:hailly.inquiries@gmail.com">
            hailly.inquiries@gmail.com
          </a>
          <a
            href="https://www.linkedin.com/in/hailly-benavidez"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </section>
    </main>
  )
}

export default App
