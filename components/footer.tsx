import { Code2, Github, Linkedin, Mail, Heart } from "lucide-react"

const navLinks = [
  { label: "Inicio", href: "#hero" },
  { label: "Projetos", href: "#projetos" },
  { label: "Habilidades", href: "#habilidades" },
  { label: "Contato", href: "#contato" },
]

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/PauloAraujoDEV25",
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/paulo-henrique-araujo-12b93b260/",
    icon: Linkedin,
  },
  {
    label: "Email",
    href: "mailto:pauloaraujodev25@gmail.com",
    icon: Mail,
  },
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-card/50">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div>
            <a
              href="#hero"
              className="mb-4 inline-flex items-center gap-2 font-mono text-lg font-bold text-foreground"
            >
              <Code2 className="h-5 w-5 text-primary" />
              <span>
                {"<"}
                <span className="text-primary">ph</span>
                {"dev25 />"}
              </span>
            </a>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Desenvolvedor Back-End em transicao para Full-Stack.
              Focado em Java, Spring Boot e bancos de dados relacionais.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="mb-4 font-mono text-xs uppercase tracking-widest text-primary">
              Navegacao
            </h4>
            <ul className="flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="mb-4 font-mono text-xs uppercase tracking-widest text-primary">
              Redes Sociais
            </h4>
            <ul className="flex flex-col gap-2.5">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    <link.icon className="h-4 w-4" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center gap-3 border-t border-border pt-8 md:flex-row md:justify-between">
          <p className="text-xs text-muted-foreground">
            {currentYear} phdev25. Todos os direitos reservados.
          </p>
          <p className="inline-flex items-center gap-1 text-xs text-muted-foreground">
            Desenvolvido com <Heart className="h-3 w-3 text-primary" /> por{" "}
            <span className="font-medium text-foreground">phdev25</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
