import { ExternalLink, Code2, Clock, Layers } from "lucide-react"

const projects = [
  {
    title: "Projeto em Desenvolvimento",
    description:
      "Site web em construcao utilizando Java e Spring Boot no back-end com HTML, CSS e JavaScript no front-end. Hospedado na Railway, o projeto esta em constante evolucao.",
    tech: ["Java", "Spring Boot", "HTML", "CSS", "JavaScript"],
    status: "Em Desenvolvimento",
    link: "https://web-production-f1a9.up.railway.app/",
    icon: Code2,
  },
  {
    title: "Proximo Projeto",
    description:
      "Em breve trarei mais novidades. Estou constantemente estudando e desenvolvendo novas solucoes. Este espaco sera atualizado com meu proximo projeto.",
    tech: ["Em Breve"],
    status: "Aguardando",
    link: null,
    icon: Clock,
  },
]

export function ProjectsSection() {
  return (
    <section id="projetos" className="relative py-24 px-6">
      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <div className="mb-16 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 font-mono text-xs text-primary">
            <Layers className="h-3 w-3" />
            Projetos
          </div>
          <h2 className="text-balance text-3xl font-bold text-foreground sm:text-4xl">
            Meus{" "}
            <span className="text-primary">Projetos</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-muted-foreground leading-relaxed">
            Confira os projetos que estou desenvolvendo e acompanhe minha
            evolucao como desenvolvedor.
          </p>
        </div>

        {/* Project cards */}
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group relative overflow-hidden rounded-2xl glow-border bg-card p-6 transition-all duration-300 hover:border-primary/30 sm:p-8"
            >
              {/* Status badge */}
              <div
                className={`mb-5 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
                  project.status === "Em Desenvolvimento"
                    ? "bg-primary/10 text-primary"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    project.status === "Em Desenvolvimento"
                      ? "bg-primary"
                      : "bg-muted-foreground"
                  }`}
                />
                {project.status}
              </div>

              {/* Icon */}
              <div className="mb-4 inline-flex rounded-xl border border-border bg-secondary p-3">
                <project.icon className="h-6 w-6 text-primary" />
              </div>

              <h3 className="mb-3 text-xl font-bold text-foreground">
                {project.title}
              </h3>

              <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>

              {/* Tech tags */}
              <div className="mb-6 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-border bg-secondary px-2.5 py-1 font-mono text-xs text-secondary-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Link */}
              {project.link ? (
                <a
                  href={project.link}
                  className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
                >
                  Ver Projeto <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                  Em breve...
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
