import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'

type Project = {
  title: string
  desc: string
  tech: string[]
  repo: string
  demo?: string
}

const PROJECTS: Project[] = [
  {
    title: 'RECODE: Zero RPG (Codemancer)',
    desc: '3D mobile RPG that gamifies learning Java and Python through interactive quests, turn-based battles, and coding challenges. My contributions: educational game mechanics, storyline design, cross-platform functionality, and game design.',
    tech: ['Unity', 'C#'],
    repo: 'https://github.com/haillyness/Codemancer',
  },
]

const SKILL_GROUPS: { label: string; items: string[] }[] = [
  { label: 'Languages', items: ['Python', 'JavaScript', 'TypeScript'] },
  { label: 'Frontend', items: ['React'] },
  { label: 'Backend', items: ['Flask', 'REST APIs'] },
  { label: 'AI/ML', items: ['PyTorch', 'TensorFlow', 'YOLO', 'EasyOCR'] },
  { label: 'Tools', items: ['Git', 'GitHub'] },
]

function App() {
  return (
    <div className="dark min-h-screen bg-zinc-950 text-zinc-50">
      <main className="mx-auto max-w-5xl space-y-20 px-6 py-16">
        <section id="hero" className="space-y-4">
          <p className="text-sm font-medium text-blue-500">
            AI/ML Engineer &amp; Full Stack Developer
          </p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Hailly Benavidez
          </h1>
          <p className="max-w-xl text-base text-zinc-400">
            Building practical computer vision models and clean, deployable web
            applications.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button
              nativeButton={false}
              className="bg-blue-500 text-white hover:bg-blue-400"
              render={
                <a
                  href="https://github.com/haillyness"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Hailly Benavidez GitHub profile"
                />
              }
            >
              GitHub
            </Button>
            <Button
              variant="outline"
              nativeButton={false}
              className="border-zinc-800 bg-zinc-900 text-zinc-100 hover:bg-zinc-800"
              render={
                <a
                  href="https://www.linkedin.com/in/hailly-benavidez"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Hailly Benavidez LinkedIn profile"
                />
              }
            >
              LinkedIn
            </Button>
          </div>
        </section>

        <section id="projects" className="space-y-6">
          <h2 className="text-2xl font-semibold tracking-tight">
            <span className="border-b-2 border-blue-500 pb-1">Projects</span>
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {PROJECTS.map((project) => (
              <Card
                key={project.title}
                className="border-zinc-800 bg-zinc-900/70 text-zinc-50 ring-zinc-800 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/10"
              >
                <CardHeader>
                  <CardTitle className="text-lg">{project.title}</CardTitle>
                  <CardDescription className="text-zinc-400">
                    {project.desc}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
                    {project.tech.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-zinc-800 bg-zinc-950 px-2.5 py-0.5 text-xs text-zinc-300"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="gap-3 border-zinc-800 bg-zinc-950/40">
                  <Button
                    size="sm"
                    variant="outline"
                    nativeButton={false}
                    className="border-zinc-800 bg-zinc-900 text-zinc-100 hover:bg-zinc-800"
                    render={
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`View source code for ${project.title}`}
                      />
                    }
                  >
                    Repo
                  </Button>
                  {project.demo && (
                    <Button
                      size="sm"
                      nativeButton={false}
                      className="bg-blue-500 text-white hover:bg-blue-400"
                      render={
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`View live demo for ${project.title}`}
                        />
                      }
                    >
                      Demo
                    </Button>
                  )}
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>

        <section id="skills" className="space-y-6">
          <h2 className="text-2xl font-semibold tracking-tight">
            <span className="border-b-2 border-blue-500 pb-1">Skills</span>
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SKILL_GROUPS.map((group) => (
              <div key={group.label} className="space-y-2.5">
                <h3 className="text-sm font-medium text-blue-500">
                  {group.label}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1 text-xs text-zinc-200"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight">
            <span className="border-b-2 border-blue-500 pb-1">Contact</span>
          </h2>
          <p className="text-sm text-zinc-400">
            Open to junior AI/ML and Full Stack opportunities.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Button
              nativeButton={false}
              className="bg-blue-500 text-white hover:bg-blue-400"
              render={
                <a
                  href="mailto:hailly.inquiries@gmail.com"
                  aria-label="Email Hailly Benavidez"
                />
              }
            >
              hailly.inquiries@gmail.com
            </Button>
            <Button
              variant="outline"
              nativeButton={false}
              className="border-zinc-800 bg-zinc-900 text-zinc-100 hover:bg-zinc-800"
              render={
                <a
                  href="https://www.linkedin.com/in/hailly-benavidez"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Connect with Hailly Benavidez on LinkedIn"
                />
              }
            >
              LinkedIn
            </Button>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
