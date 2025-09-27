"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  GraduationCap,
  Users,
  Calendar,
  MapPin,
  Trophy,
  Target,
  Rocket,
  Star,
  BookOpen,
  Code,
  Brain,
  Zap,
  Award,
} from "lucide-react"

export function ExperienceSection() {
  const timeline = [
    {
      type: "education",
      title: "B.Tech in Computer Engineering",
      organization: "Madan Mohan Malaviya College, Gorakhpur",
      period: "2025 - Present",
      status: "3rd Semester",
      description:
        "Currently pursuing Bachelor of Technology in Computer Engineering with focus on software development, algorithms, and system design.",
      icon: GraduationCap,
      color: "from-primary to-secondary",
      achievements: ["CGPA: 7.5+", "Dean's List", "Programming Club Member"],
    }
  ]

  const skills = [
    { name: "Problem Solving", level: 90, icon: Brain, color: "from-primary to-secondary" },
    { name: "Team Leadership", level: 85, icon: Users, color: "from-accent to-primary" },
    { name: "Project Management", level: 80, icon: Target, color: "from-secondary to-accent" },
    { name: "Communication", level: 88, icon: BookOpen, color: "from-primary to-accent" },
  ]

  const futurePlans = [
    {
      title: "Software Development Internship",
      description: "Seeking opportunities to apply skills in real-world projects and gain industry experience",
      timeline: "Summer 2025",
      icon: Rocket,
      priority: "high",
      color: "from-primary to-secondary",
    },
    {
      title: "Open Source Contributions",
      description: "Contributing to open source projects and building community presence in tech ecosystem",
      timeline: "Ongoing",
      icon: Star,
      priority: "medium",
      color: "from-accent to-primary",
    },
    {
      title: "Research Projects",
      description: "Exploring AI/ML applications in software development and emerging technologies",
      timeline: "2025-2026",
      icon: Trophy,
      priority: "high",
      color: "from-secondary to-accent",
    },
  ]

  return (
    <section
      id="experience"
      className="py-20 bg-gradient-to-br from-background via-muted/10 to-background relative overflow-hidden"
    >
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.02)_1px,transparent_1px)] bg-[size:120px_120px]" />

        <motion.div
          className="absolute top-10 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 12,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-10 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 15,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 2,
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.h2
            className="text-4xl sm:text-5xl font-bold mb-4 neon-text"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-secondary">
              Experience & Education
            </span>
          </motion.h2>
          <motion.div
            className="w-24 h-1 bg-gradient-to-r from-primary via-accent to-secondary mx-auto mb-6 glow-effect"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          />
          <motion.p
            className="text-muted-foreground max-w-2xl mx-auto text-pretty text-lg"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
          >
            My educational journey and involvement in technical communities
          </motion.p>
        </motion.div>

        <div className="relative mb-20">
          <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-accent to-secondary rounded-full shadow-2xl glow-effect"></div>

          <div className="space-y-12">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50, rotateY: -15 }}
                whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="relative flex items-start group"
              >
                <motion.div
                  className={`absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 bg-gradient-to-r ${item.color} rounded-full border-4 border-background shadow-2xl z-10 glow-effect`}
                  animate={{
                    scale: [1, 1.3, 1],
                    boxShadow: [
                      "0 0 0 0 rgba(59, 130, 246, 0.4)",
                      "0 0 0 15px rgba(59, 130, 246, 0)",
                      "0 0 0 0 rgba(59, 130, 246, 0)",
                    ],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Number.POSITIVE_INFINITY,
                    delay: index * 0.5,
                  }}
                ></motion.div>

                <div className="ml-20 flex-1">
                  <motion.div
                    whileHover={{
                      scale: 1.02,
                      rotateX: 2,
                      rotateY: 2,
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="perspective-1000"
                  >
                    <Card className="glass-effect hover:glow-effect transition-all duration-500 border-primary/20 hover:border-primary/40">
                      <CardContent className="p-8">
                        <div className="flex items-start justify-between mb-6">
                          <div className="flex items-center space-x-4">
                            <motion.div
                              className={`w-16 h-16 bg-gradient-to-r ${item.color} rounded-2xl flex items-center justify-center shadow-2xl glow-effect`}
                              whileHover={{ rotate: 360, scale: 1.1 }}
                              transition={{ duration: 0.6 }}
                            >
                              <item.icon className="w-8 h-8 text-white" />
                            </motion.div>
                            <div>
                              <h3 className="text-xl font-bold text-foreground mb-1">{item.title}</h3>
                              <p className="text-muted-foreground flex items-center">
                                <MapPin className="w-4 h-4 mr-2" />
                                {item.organization}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center text-sm text-muted-foreground mb-2">
                              <Calendar className="w-4 h-4 mr-2" />
                              {item.period}
                            </div>
                            <Badge className={`bg-gradient-to-r ${item.color} text-white border-none shadow-lg`}>
                              {item.status}
                            </Badge>
                          </div>
                        </div>

                        <p className="text-muted-foreground text-pretty leading-relaxed mb-6">{item.description}</p>

                        <div className="flex flex-wrap gap-3">
                          {item.achievements.map((achievement, i) => (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, scale: 0.8 }}
                              whileInView={{ opacity: 1, scale: 1 }}
                              transition={{ delay: i * 0.1 }}
                              whileHover={{ scale: 1.05, y: -2 }}
                            >
                              <Badge
                                variant="outline"
                                className="text-xs glass-effect bg-primary/5 hover:bg-primary/10 transition-all duration-200 border border-primary/30"
                              >
                                <Award className="w-3 h-3 mr-1 text-primary" />
                                {achievement}
                              </Badge>
                            </motion.div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <motion.h3
            className="text-3xl font-bold mb-8 text-center neon-text"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-secondary">
              Key Competencies
            </span>
          </motion.h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <Card className="text-center p-6 glass-effect hover:glow-effect transition-all duration-300 border-primary/20 hover:border-primary/40 h-full">
                  <CardContent className="p-0">
                    <motion.div
                      className={`w-20 h-20 bg-gradient-to-r ${skill.color} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-2xl glow-effect`}
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.8 }}
                    >
                      <skill.icon className="w-10 h-10 text-white" />
                    </motion.div>
                    <h4 className="font-bold text-lg text-foreground mb-4">{skill.name}</h4>
                    <div className="w-full bg-muted/50 rounded-full h-3 mb-3 overflow-hidden">
                      <motion.div
                        className={`bg-gradient-to-r ${skill.color} h-3 rounded-full shadow-lg glow-effect`}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1.5, delay: index * 0.2 }}
                        viewport={{ once: true }}
                      />
                    </div>
                    <span className="text-sm font-bold text-primary">{skill.level}%</span>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="glass-effect rounded-3xl p-8 glow-effect"
        >
          <motion.h3
            className="text-3xl font-bold mb-8 text-center neon-text"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-secondary">
              Future Roadmap
            </span>
          </motion.h3>
          <div className="grid md:grid-cols-3 gap-8">
            {futurePlans.map((plan, index) => (
              <motion.div
                key={plan.title}
                initial={{ opacity: 0, y: 20, rotateX: -15 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{
                  scale: 1.05,
                  y: -5,
                }}
                className="perspective-1000"
              >
                <Card
                  className={`text-center p-8 glass-effect hover:glow-effect transition-all duration-500 border-primary/20 hover:border-primary/40 h-full relative overflow-hidden ${
                    plan.priority === "high" ? "ring-2 ring-primary/30" : ""
                  }`}
                >
                  {plan.priority === "high" && (
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-gradient-to-r from-primary to-secondary text-white border-none shadow-lg">
                        <Zap className="w-3 h-3 mr-1" />
                        High Priority
                      </Badge>
                    </div>
                  )}
                  <CardContent className="p-0">
                    <motion.div
                      className={`w-20 h-20 bg-gradient-to-r ${plan.color} rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl glow-effect`}
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.8 }}
                    >
                      <plan.icon className="w-10 h-10 text-white" />
                    </motion.div>
                    <h4 className="font-bold text-foreground mb-4 text-xl">{plan.title}</h4>
                    <p className="text-muted-foreground mb-6 text-pretty leading-relaxed">{plan.description}</p>
                    <Badge className={`bg-gradient-to-r ${plan.color} text-white border-none shadow-lg px-4 py-2`}>
                      <Calendar className="w-3 h-3 mr-1" />
                      {plan.timeline}
                    </Badge>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
