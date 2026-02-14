import { ParticlesBackground } from "@/components/particles-background"
import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { ProjectsSection } from "@/components/projects-section"
import { SkillsSection } from "@/components/skills-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <>
      <ParticlesBackground />
      <Navbar />
      <main className="relative z-10">
        <HeroSection />
        <div className="mx-auto max-w-6xl px-6">
          <div className="h-px w-full bg-border" />
        </div>
        <ProjectsSection />
        <div className="mx-auto max-w-6xl px-6">
          <div className="h-px w-full bg-border" />
        </div>
        <SkillsSection />
        <div className="mx-auto max-w-6xl px-6">
          <div className="h-px w-full bg-border" />
        </div>
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
