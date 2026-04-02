"use client"

import { useInView } from "@/hooks/use-in-view"
import { 
  Palette, 
  Layout, 
  Camera, 
  Video, 
  Code, 
  Wrench,
  FileSpreadsheet
} from "lucide-react"
import { cn } from "@/lib/utils"

const skillCategories = [
  { icon: Palette, name: "Graphic Design", color: "bg-pink-500/10 text-pink-500" },
  { icon: Layout, name: "UI/UX Design", color: "bg-blue-500/10 text-blue-500" },
  { icon: Camera, name: "Photo Editing", color: "bg-amber-500/10 text-amber-500" },
  { icon: Video, name: "Videography", color: "bg-red-500/10 text-red-500" },
  { icon: Code, name: "Programming", color: "bg-green-500/10 text-green-500" },
  { icon: Wrench, name: "Technical Support", color: "bg-slate-500/10 text-slate-500" },
  { icon: FileSpreadsheet, name: "Microsoft Office", color: "bg-orange-500/10 text-orange-500" },
]

const programmingLanguages = [
  { name: "C++", level: 80, icon: "⚡" },
  { name: "Python", level: 75, icon: "🐍" },
  { name: "HTML/CSS", level: 90, icon: "🌐" },
  { name: "JavaScript", level: 85, icon: "✨" },
  { name: "C#", level: 70, icon: "🎮" },
  { name: "Ruby", level: 60, icon: "💎" },
  { name: "React", level: 80, icon: "⚛️" },
]

export function SkillsSection() {
  const { ref, isInView } = useInView({ threshold: 0.1 })

  return (
    <section id="skills" className="py-20 lg:py-32">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            "transition-all duration-700",
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          )}
        >
          <div className="text-center mb-16">
            <p className="text-primary font-medium mb-2 tracking-wide uppercase text-sm">
              What I can do
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-balance">
              My Skills
            </h2>
          </div>

          {/* Skill Categories */}
          <div className="mb-16">
            <h3 className="text-xl font-semibold text-foreground mb-6 text-center">
              Areas of Expertise
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {skillCategories.map((skill, index) => (
                <div
                  key={skill.name}
                  className={cn(
                    "p-6 rounded-2xl bg-card border border-border/50 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-2 group cursor-default",
                    isInView ? "opacity-100 scale-100" : "opacity-0 scale-95"
                  )}
                  style={{
                    transitionDelay: isInView ? `${index * 100}ms` : "0ms",
                  }}
                >
                  <div
                    className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110",
                      skill.color
                    )}
                  >
                    <skill.icon className="w-6 h-6" />
                  </div>
                  <p className="font-medium text-foreground">{skill.name}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Programming Languages */}
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-6 text-center">
              Programming Languages
            </h3>
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {programmingLanguages.map((lang, index) => (
                <div
                  key={lang.name}
                  className={cn(
                    "p-4 rounded-xl bg-card border border-border/50 transition-all duration-500",
                    isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
                  )}
                  style={{
                    transitionDelay: isInView ? `${300 + index * 100}ms` : "0ms",
                  }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{lang.icon}</span>
                      <span className="font-medium text-foreground">{lang.name}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">{lang.level}%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className={cn(
                        "h-full bg-primary rounded-full transition-all duration-1000 ease-out",
                        isInView ? "opacity-100" : "opacity-0"
                      )}
                      style={{
                        width: isInView ? `${lang.level}%` : "0%",
                        transitionDelay: isInView ? `${500 + index * 100}ms` : "0ms",
                      }}
                    />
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
