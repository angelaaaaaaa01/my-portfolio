"use client"

import { useInView } from "@/hooks/use-in-view"
import { GraduationCap, School, BookOpen } from "lucide-react"
import { cn } from "@/lib/utils"

const educationData = [
  {
    icon: School,
    level: "Primary Education",
    school: "Norzagaray Elementary School",
    years: "2011 - 2016",
    description: "Foundation years of academic excellence",
  },
  {
    icon: BookOpen,
    level: "Secondary Education",
    school: "Norzagaray National High School",
    years: "2016 - 2020",
    description: "Junior High School education with focus on academics",
  },
  {
    icon: BookOpen,
    level: "Senior High School",
    school: "Norzagaray National High School",
    years: "2020 - 2022",
    description: "STEM/TVL track specialization",
  },
  {
    icon: GraduationCap,
    level: "Tertiary Education",
    school: "BS Computer Science",
    years: "2022 - 2026",
    description: "Currently pursuing a degree in Computer Science",
  },
]

export function EducationSection() {
  const { ref, isInView } = useInView({ threshold: 0.1 })

  return (
    <section id="education" className="py-20 lg:py-32 bg-muted/30">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            "transition-all duration-700",
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          )}
        >
          <div className="text-center mb-16">
            <p className="text-primary font-medium mb-2 tracking-wide uppercase text-sm">
              My Journey
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-balance">
              Education
            </h2>
          </div>

          {/* Timeline */}
          <div className="relative max-w-3xl mx-auto">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-border" />

            {educationData.map((item, index) => (
              <div
                key={item.level}
                className={cn(
                  "relative mb-12 last:mb-0 transition-all duration-700",
                  isInView ? "opacity-100" : "opacity-0",
                  index % 2 === 0 ? "md:pr-1/2" : "md:pl-1/2 md:ml-auto"
                )}
                style={{
                  transitionDelay: isInView ? `${index * 200}ms` : "0ms",
                }}
              >
                <div
                  className={cn(
                    "ml-12 md:ml-0 p-6 rounded-2xl bg-card border border-border/50 shadow-sm hover:shadow-md transition-all duration-300",
                    index % 2 === 0 ? "md:mr-8" : "md:ml-8"
                  )}
                >
                  {/* Timeline dot */}
                  <div
                    className={cn(
                      "absolute left-2.5 md:left-1/2 md:-translate-x-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background shadow-md",
                      isInView ? "scale-100" : "scale-0"
                    )}
                    style={{
                      transitionDelay: isInView ? `${index * 200 + 100}ms` : "0ms",
                      transition: "transform 0.3s ease-out",
                    }}
                  />

                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <span className="inline-block px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full mb-2">
                        {item.years}
                      </span>
                      <h3 className="font-semibold text-foreground text-lg">
                        {item.level}
                      </h3>
                      <p className="text-primary font-medium">{item.school}</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
