"use client"

import { Braces, Database, Server, Users, Brain, MessageSquare, Target, Lightbulb, Sparkles, ScanSearch } from "lucide-react"

const techSkills = [
  {
    name: "Java",
    icon: Braces,
    level: 75,
    description: "Linguagem principal de estudo e desenvolvimento",
  },
  {
    name: "Spring Boot",
    icon: Server,
    level: 60,
    description: "Framework para construcao de APIs RESTful",
  },
  {
    name: "MySQL",
    icon: Database,
    level: 65,
    description: "Banco de dados relacional para aplicacoes web",
  },
  {
    name: "PostgreSQL",
    icon: Database,
    level: 55,
    description: "Banco de dados avancado e escalavel",
  },
]

const learningSkills = [
  { name: "React", icon: Braces },
  { name: "TypeScript", icon: Braces },
]

const softSkills = [
  {
    name: "Trabalho em Equipe",
    icon: Users,
    description: "Colaboracao eficiente com diferentes perfis e equipes",
  },
  {
    name: "Resolucao de Problemas",
    icon: Brain,
    description: "Analise critica e busca por solucoes eficientes",
  },
  {
    name: "Comunicacao",
    icon: MessageSquare,
    description: "Clareza e objetividade na troca de informacoes",
  },
  {
    name: "Foco em Resultados",
    icon: Target,
    description: "Comprometimento com entregas de qualidade",
  },
  {
    name: "Aprendizado Continuo",
    icon: Lightbulb,
    description: "Curiosidade e dedicacao ao aprimoramento constante",
  },
  {
    name: "Pensamento Analitico",
    icon: ScanSearch,
    description: "Capacidade de analisar cenarios com profundidade e tomar decisoes baseadas em dados",
  },
]

export function SkillsSection() {
  return (
    <section id="habilidades" className="relative py-24 px-6">
      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <div className="mb-16 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 font-mono text-xs text-primary">
            <Sparkles className="h-3 w-3" />
            Habilidades
          </div>
          <h2 className="text-balance text-3xl font-bold text-foreground sm:text-4xl">
            Tecnologias &{" "}
            <span className="text-primary">Soft Skills</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-muted-foreground leading-relaxed">
            As ferramentas que domino e as habilidades que fazem a diferenca
            no dia a dia como desenvolvedor.
          </p>
        </div>

        {/* Tech skills */}
        <div className="mb-12">
          <h3 className="mb-6 font-mono text-sm text-primary uppercase tracking-widest">
            {"// Linguagens & Ferramentas"}
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {techSkills.map((skill) => (
              <div
                key={skill.name}
                className="group rounded-xl glow-border bg-card p-5 transition-all duration-300 hover:border-primary/30"
              >
                <div className="mb-3 flex items-center gap-3">
                  <div className="rounded-lg border border-border bg-secondary p-2">
                    <skill.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">{skill.name}</h4>
                    <p className="text-xs text-muted-foreground">{skill.description}</p>
                  </div>
                </div>
                {/* Progress bar */}
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                  <div
                    className="h-full rounded-full bg-primary/70 transition-all duration-700"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Learning */}
        <div className="mb-12">
          <h3 className="mb-6 font-mono text-sm text-primary uppercase tracking-widest">
            {"// Estudando"}
          </h3>
          <div className="flex flex-wrap gap-3">
            {learningSkills.map((skill) => (
              <div
                key={skill.name}
                className="inline-flex items-center gap-2 rounded-lg border border-dashed border-primary/30 bg-primary/5 px-4 py-2.5 text-sm text-primary"
              >
                <skill.icon className="h-4 w-4" />
                {skill.name}
                <span className="ml-1 rounded bg-primary/20 px-1.5 py-0.5 text-[10px] uppercase tracking-wider">
                  em breve
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Soft skills */}
        <div>
          <h3 className="mb-6 font-mono text-sm text-primary uppercase tracking-widest">
            {"// Soft Skills"}
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {softSkills.map((skill) => (
              <div
                key={skill.name}
                className="group flex items-start gap-3 rounded-xl glow-border bg-card p-5 transition-all duration-300 hover:border-primary/30"
              >
                <div className="rounded-lg border border-border bg-secondary p-2 shrink-0">
                  <skill.icon className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground text-sm">{skill.name}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {skill.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
