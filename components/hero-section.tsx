"use client"

import { ArrowDown, Github, Linkedin, Mail } from "lucide-react"
import { GeometricShapes } from "./geometric-shapes"
import { useEffect, useState } from "react"

const roles = [
  "Desenvolvedor Back-End",
  "Estudante de Java",
  "Futuro Full-Stack",
]

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayText, setDisplayText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentRole = roles[roleIndex]
    let timeout: NodeJS.Timeout

    if (!isDeleting && displayText === currentRole) {
      timeout = setTimeout(() => setIsDeleting(true), 2000)
    } else if (isDeleting && displayText === "") {
      setIsDeleting(false)
      setRoleIndex((prev) => (prev + 1) % roles.length)
    } else if (isDeleting) {
      timeout = setTimeout(() => {
        setDisplayText(currentRole.substring(0, displayText.length - 1))
      }, 40)
    } else {
      timeout = setTimeout(() => {
        setDisplayText(currentRole.substring(0, displayText.length + 1))
      }, 80)
    }

    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, roleIndex])

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center px-6"
    >
      <GeometricShapes />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        {/* Name */}
        <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
          Ola, eu sou{" "}
          <span className="text-glow text-primary">phdev25</span>
        </h1>

        {/* Typing role */}
        <div className="mt-6 flex items-center justify-center gap-1 font-mono text-xl text-muted-foreground sm:text-2xl">
          <span className="text-primary/60">{">"}</span>
          <span>{displayText}</span>
          <span className="animate-pulse text-primary">|</span>
        </div>

        {/* Description */}
        <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Apaixonado por tecnologia e desenvolvimento de software.
          Atualmente focado em{" "}
          <span className="text-foreground font-medium">Java</span> e{" "}
          <span className="text-foreground font-medium">Spring Boot</span>,
          construindo solucoes robustas para o back-end e em transicao para
          o universo full-stack.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href="#projetos"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90"
          >
            Ver Projetos
            <ArrowDown className="h-4 w-4" />
          </a>
          <a
            href="#contato"
            className="inline-flex items-center gap-2 rounded-xl border border-border px-6 py-3 text-sm font-semibold text-foreground transition-all hover:border-primary/40 hover:text-primary"
          >
            Entrar em Contato
          </a>
        </div>

        {/* Social links */}
        <div className="mt-12 flex items-center justify-center gap-5">
          <a
            href="https://github.com/PauloAraujoDEV25"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-border p-2.5 text-muted-foreground transition-all hover:border-primary/40 hover:text-primary"
            aria-label="GitHub"
          >
            <Github className="h-5 w-5" />
          </a>
          <a
            href="https://www.linkedin.com/in/paulo-henrique-araujo-12b93b260/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-border p-2.5 text-muted-foreground transition-all hover:border-primary/40 hover:text-primary"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-5 w-5" />
          </a>
          <a
            href="mailto:pauloaraujodev25@gmail.com"
            className="rounded-lg border border-border p-2.5 text-muted-foreground transition-all hover:border-primary/40 hover:text-primary"
            aria-label="Email"
          >
            <Mail className="h-5 w-5" />
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <ArrowDown className="h-5 w-5 text-muted-foreground" />
      </div>
    </section>
  )
}
