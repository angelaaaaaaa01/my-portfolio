"use client"

import { useInView } from "@/hooks/use-in-view"
import { Lightbulb, Palette, Code } from "lucide-react"
import { cn } from "@/lib/utils"

const traits = [
  {
    icon: Lightbulb,
    title: "Problem Solving",
    description: "Analytical thinker with a passion for finding creative solutions",
  },
  {
    icon: Palette,
    title: "Creative Design",
    description: "Eye for aesthetics and user-centered design principles",
  },
  {
    icon: Code,
    title: "Development",
    description: "Building functional and efficient digital solutions",
  },
]

export function AboutSection() {
  const { ref, isInView } = useInView({ threshold: 0.2 })

  return (
    <section id="about" className="py-20 lg:py-32 bg-muted/30">
      <div
        ref={ref}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div
          className={cn(
            "transition-all duration-700",
            isInView
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          )}
        >
          <div className="text-center mb-16">
            <p className="text-primary font-medium mb-2 tracking-wide uppercase text-sm">
              Get to know me
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-balance">
              About Me
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                I am a motivated Computer Science student with hands-on experience in 
                design, programming, and multimedia. I am passionate about creating 
                user-friendly and visually appealing systems that make a difference.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                My journey in technology started with a curiosity for how things work, 
                which evolved into a deep passion for software development and creative 
                design. I believe in the power of combining technical expertise with 
                creative thinking to build meaningful digital experiences.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                When I&apos;m not coding, you can find me exploring new design trends, 
                learning new technologies, or working on personal projects that challenge 
                my skills and creativity.
              </p>
            </div>

            {/* Traits */}
            <div className="grid gap-6">
              {traits.map((trait, index) => (
                <div
                  key={trait.title}
                  className={cn(
                    "flex gap-4 p-6 rounded-2xl bg-card border border-border/50 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1",
                    isInView
                      ? "opacity-100 translate-x-0"
                      : "opacity-0 translate-x-10"
                  )}
                  style={{
                    transitionDelay: isInView ? `${index * 150}ms` : "0ms",
                  }}
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <trait.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">
                      {trait.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {trait.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
