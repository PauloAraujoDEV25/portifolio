"use client"

import { Mail, Github, Linkedin, Send, MapPin } from "lucide-react"

export function ContactSection() {
  return (
    <section id="contato" className="relative py-24 px-6">
      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <div className="mb-16 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 font-mono text-xs text-primary">
            <Send className="h-3 w-3" />
            Contato
          </div>
          <h2 className="text-balance text-3xl font-bold text-foreground sm:text-4xl">
            Vamos{" "}
            <span className="text-primary">Conversar?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-muted-foreground leading-relaxed">
            Estou aberto a oportunidades, colaboracoes e novas conexoes.
            Sinta-se a vontade para entrar em contato.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Contact info */}
          <div className="flex flex-col gap-6">
            <div className="rounded-2xl glow-border bg-card p-6 sm:p-8">
              <h3 className="mb-6 text-lg font-bold text-foreground">
                Informacoes de Contato
              </h3>

              <div className="flex flex-col gap-5">
                <a
                  href="mailto:pauloaraujodev25@gmail.com"
                  className="group flex items-center gap-4 rounded-xl bg-secondary p-4 transition-all hover:bg-primary/10"
                >
                  <div className="rounded-lg border border-border bg-background p-2.5 transition-colors group-hover:border-primary/30">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Email</p>
                    <p className="text-sm font-medium text-foreground">pauloaraujodev25@gmail.com</p>
                  </div>
                </a>

                <a
                  href="https://github.com/PauloAraujoDEV25"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-xl bg-secondary p-4 transition-all hover:bg-primary/10"
                >
                  <div className="rounded-lg border border-border bg-background p-2.5 transition-colors group-hover:border-primary/30">
                    <Github className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">GitHub</p>
                    <p className="text-sm font-medium text-foreground">github.com/PauloAraujoDEV25</p>
                  </div>
                </a>

                <a
                  href="https://www.linkedin.com/in/paulo-henrique-araujo-12b93b260/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-xl bg-secondary p-4 transition-all hover:bg-primary/10"
                >
                  <div className="rounded-lg border border-border bg-background p-2.5 transition-colors group-hover:border-primary/30">
                    <Linkedin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">LinkedIn</p>
                    <p className="text-sm font-medium text-foreground">Paulo Henrique Araujo</p>
                  </div>
                </a>

                <div className="flex items-center gap-4 rounded-xl bg-secondary p-4">
                  <div className="rounded-lg border border-border bg-background p-2.5">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Localizacao</p>
                    <p className="text-sm font-medium text-foreground">Uberlanida - MG, Brasil</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="rounded-2xl glow-border bg-card p-6 sm:p-8">
            <h3 className="mb-6 text-lg font-bold text-foreground">
              Envie uma Mensagem
            </h3>
            <form
              className="flex flex-col gap-5"
              onSubmit={(e) => e.preventDefault()}
            >
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block text-xs font-medium text-muted-foreground"
                >
                  Nome
                </label>
                <input
                  type="text"
                  id="name"
                  placeholder="Seu nome"
                  className="w-full rounded-lg border border-border bg-secondary px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/30 transition-colors"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-xs font-medium text-muted-foreground"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  placeholder="seu@email.com"
                  className="w-full rounded-lg border border-border bg-secondary px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/30 transition-colors"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-xs font-medium text-muted-foreground"
                >
                  Mensagem
                </label>
                <textarea
                  id="message"
                  rows={4}
                  placeholder="Escreva sua mensagem..."
                  className="w-full resize-none rounded-lg border border-border bg-secondary px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/30 transition-colors"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90"
              >
                <Send className="h-4 w-4" />
                Enviar Mensagem
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
