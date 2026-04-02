"use client"

import { useInView } from "@/hooks/use-in-view"
import { ExternalLink, Github, Folder } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "A fully responsive online shopping platform with cart functionality, user authentication, and payment integration.",
    tech: ["React", "Node.js", "MongoDB", "Stripe"],
    github: "#",
    demo: "#",
  },
  {
    title: "Task Management App",
    description:
      "A productivity app for managing tasks and projects with drag-and-drop functionality and team collaboration features.",
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    github: "#",
    demo: "#",
  },
  {
    title: "Portfolio Website",
    description:
      "A modern and responsive portfolio website showcasing projects and skills with smooth animations.",
    tech: ["React", "Tailwind CSS", "Framer Motion"],
    github: "#",
    demo: "#",
  },
  {
    title: "Weather Dashboard",
    description:
      "Real-time weather application with location-based forecasts, interactive maps, and weather alerts.",
    tech: ["JavaScript", "OpenWeather API", "Chart.js"],
    github: "#",
    demo: "#",
  },
  {
    title: "Social Media App",
    description:
      "A social networking platform with real-time messaging, post sharing, and user interactions.",
    tech: ["React Native", "Firebase", "Redux"],
    github: "#",
    demo: "#",
  },
  {
    title: "AI Image Generator",
    description:
      "An AI-powered application that generates unique images based on text prompts using machine learning.",
    tech: ["Python", "TensorFlow", "Flask", "React"],
    github: "#",
    demo: "#",
  },
]

export function ProjectsSection() {
  const { ref, isInView } = useInView({ threshold: 0.1 })

  return (
    <section id="projects" className="py-20 lg:py-32">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            "transition-all duration-700",
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          )}
        >
          <div className="text-center mb-16">
            <p className="text-primary font-medium mb-2 tracking-wide uppercase text-sm">
              My Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-balance">
              Featured Projects
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <div
                key={project.title}
                className={cn(
                  "group p-6 rounded-2xl bg-card border border-border/50 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2",
                  isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                )}
                style={{
                  transitionDelay: isInView ? `${index * 100}ms` : "0ms",
                }}
              >
                {/* Project Icon */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    <Folder className="w-6 h-6 text-primary group-hover:text-primary-foreground" />
                  </div>
                  <div className="flex gap-2">
                    <a
                      href={project.github}
                      className="p-2 rounded-lg hover:bg-muted transition-colors"
                      aria-label="View GitHub repository"
                    >
                      <Github className="w-5 h-5 text-muted-foreground hover:text-foreground" />
                    </a>
                    <a
                      href={project.demo}
                      className="p-2 rounded-lg hover:bg-muted transition-colors"
                      aria-label="View live demo"
                    >
                      <ExternalLink className="w-5 h-5 text-muted-foreground hover:text-foreground" />
                    </a>
                  </div>
                </div>

                {/* Project Info */}
                <h3 className="font-semibold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-medium bg-muted text-muted-foreground rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" size="lg" className="rounded-full px-8">
              View All Projects
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
