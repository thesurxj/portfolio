"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Github, Play, Shield, Recycle, Music, Sparkles, Zap, Rocket } from "lucide-react"

export function ProjectsSection() {
  const projects = [
    {
      title: "Spotify Clone",
      description:
        "A fully functional music streaming application with play/pause controls, seekbar functionality, localStorage memory for user preferences, and dynamic song loading capabilities.",
      image: "/spotify-clone-music-streaming-interface.jpg",
      technologies: ["HTML", "CSS", "JavaScript", "LocalStorage API"],
      features: ["Play/Pause Controls", "Seekbar", "LocalStorage Memory", "Dynamic Loading"],
      icon: Music,
      color: "from-green-500 to-green-600",
      github: "#",
      demo: "#",
      status: "Completed",
    },
    {
      title: "Disaster Management Website (Aapda)",
      description:
        "A comprehensive emergency response platform designed to provide disaster support, emergency alerts, and resource coordination during critical situations.",
      image: "/disaster-management-emergency-response-dashboard.jpg",
      technologies: ["HTML", "CSS", "JavaScript", "Bootstrap"],
      features: ["Emergency Alerts", "Resource Coordination", "Real-time Updates", "Mobile Responsive"],
      icon: Shield,
      color: "from-red-500 to-red-600",
      github: "#",
      demo: "#",
      status: "Completed",
    },
    {
      title: "Waste Collection Platform",
      description:
        "A sustainability-focused platform for recycling and waste management with home collection services and tree plantation goals to promote environmental consciousness.",
      image: "/waste-collection-recycling-platform-interface.jpg",
      technologies: ["React.js", "Node.js", "CSS", "JavaScript"],
      features: ["Home Collection", "Tree Plantation Goals", "Recycling Tracking", "Sustainability Metrics"],
      icon: Recycle,
      color: "from-emerald-500 to-emerald-600",
      github: "#",
      demo: "#",
      status: "Completed",
    },
  ]

  const upcomingProjects = [
    {
      title: "E-commerce Platform",
      description: "Full-stack e-commerce solution with payment integration and modern UI",
      status: "Planning",
      icon: Sparkles,
      color: "from-purple-500 to-purple-600",
    },
    {
      title: "Task Management App",
      description: "Collaborative project management tool with real-time updates and team features",
      status: "In Development",
      icon: Zap,
      color: "from-blue-500 to-blue-600",
    },
    {
      title: "AI Chat Assistant",
      description: "Intelligent chatbot using natural language processing and machine learning",
      status: "Research Phase",
      icon: Rocket,
      color: "from-cyan-500 to-cyan-600",
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const projectVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  }

  return (
    <section
      id="projects"
      className="py-20 bg-gradient-to-br from-background via-muted/10 to-background relative overflow-hidden"
    >
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:80px_80px]" />

        <motion.div
          className="absolute top-20 right-1/4 w-64 h-64 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full blur-3xl"
          animate={{
            x: [0, 30, 0],
            y: [0, -20, 0],
            scale: [1, 1.1, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 15,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-40 left-1/4 w-80 h-80 bg-gradient-to-l from-accent/15 to-secondary/15 rounded-full blur-3xl"
          animate={{
            x: [0, -25, 0],
            y: [0, 15, 0],
            scale: [1, 1.15, 1],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 18,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 2,
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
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
              Featured Projects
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
            Here are some of the projects I've worked on that showcase my skills and passion for solving real-world
            problems
          </motion.p>
        </motion.div>

        <motion.div
          className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8 mb-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              variants={projectVariants}
              whileHover={{
                y: -15,
                scale: 1.02,
                transition: { type: "spring", stiffness: 300, damping: 20 },
              }}
            >
              <Card className="group overflow-hidden glass-effect hover:glow-effect transition-all duration-500 border-primary/20 hover:border-primary/40 h-full relative">
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-5`}
                  initial={{ scale: 0 }}
                  whileHover={{ scale: 1 }}
                  transition={{ duration: 0.3 }}
                />

                <div className="relative overflow-hidden">
                  <motion.img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-48 object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  />

                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />

                  <motion.div
                    className="absolute top-4 left-4"
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    transition={{
                      duration: 0.6,
                      delay: index * 0.1 + 0.3,
                      type: "spring",
                      stiffness: 200,
                    }}
                    viewport={{ once: true }}
                    whileHover={{
                      scale: 1.2,
                      rotate: 360,
                      transition: { duration: 0.5 },
                    }}
                  >
                    <div
                      className={`w-14 h-14 bg-gradient-to-r ${project.color} rounded-xl flex items-center justify-center shadow-2xl glow-effect`}
                    >
                      <project.icon className="w-7 h-7 text-white" />
                    </div>
                  </motion.div>

                  <motion.div
                    className="absolute top-4 right-4"
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 + 0.5 }}
                    viewport={{ once: true }}
                  >
                    <Badge className={`bg-gradient-to-r ${project.color} text-white border-none shadow-lg`}>
                      {project.status}
                    </Badge>
                  </motion.div>
                </div>

                <CardContent className="p-6 flex flex-col h-full relative z-10">
                  <div className="flex-1">
                    <motion.h3
                      className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 + 0.5 }}
                      viewport={{ once: true }}
                    >
                      {project.title}
                    </motion.h3>

                    <motion.p
                      className="text-muted-foreground mb-6 text-pretty leading-relaxed"
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 + 0.6 }}
                      viewport={{ once: true }}
                    >
                      {project.description}
                    </motion.p>

                    <motion.div
                      className="flex flex-wrap gap-2 mb-6"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ duration: 0.5, delay: index * 0.1 + 0.7 }}
                      viewport={{ once: true }}
                    >
                      {project.technologies.map((tech, techIndex) => (
                        <motion.div
                          key={tech}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{
                            duration: 0.3,
                            delay: index * 0.1 + 0.8 + techIndex * 0.05,
                          }}
                          viewport={{ once: true }}
                          whileHover={{ scale: 1.1, y: -2 }}
                        >
                          <Badge
                            variant="secondary"
                            className="text-xs glass-effect hover:bg-primary/20 hover:text-primary transition-all duration-200 border border-primary/20"
                          >
                            {tech}
                          </Badge>
                        </motion.div>
                      ))}
                    </motion.div>

                    <motion.div
                      className="mb-6"
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 + 0.9 }}
                      viewport={{ once: true }}
                    >
                      <h4 className="text-sm font-bold text-foreground mb-3 flex items-center">
                        <Zap className="w-4 h-4 mr-2 text-primary" />
                        Key Features:
                      </h4>
                      <ul className="text-sm text-muted-foreground space-y-2">
                        {project.features.map((feature, featureIndex) => (
                          <motion.li
                            key={feature}
                            className="flex items-center glass-effect rounded-lg p-2"
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{
                              duration: 0.3,
                              delay: index * 0.1 + 1 + featureIndex * 0.05,
                            }}
                            viewport={{ once: true }}
                            whileHover={{ x: 5, transition: { duration: 0.2 } }}
                          >
                            <motion.div
                              className="w-2 h-2 bg-gradient-to-r from-primary to-accent rounded-full mr-3 glow-effect"
                              animate={{ scale: [1, 1.2, 1] }}
                              transition={{
                                duration: 2,
                                repeat: Number.POSITIVE_INFINITY,
                                delay: featureIndex * 0.2,
                              }}
                            />
                            {feature}
                          </motion.li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>

                  <motion.div
                    className="flex gap-3 pt-4 border-t border-primary/20"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 + 1.2 }}
                    viewport={{ once: true }}
                  >
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex-1">
                      <Button
                        size="sm"
                        className="w-full relative overflow-hidden group bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 glow-effect"
                        asChild
                      >
                        <a href={project.demo} target="_blank" rel="noopener noreferrer">
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                            initial={{ x: "-100%" }}
                            whileHover={{ x: "100%" }}
                            transition={{ duration: 0.6 }}
                          />
                          <Play className="w-4 h-4 mr-2 relative z-10" />
                          <span className="relative z-10">Live Demo</span>
                        </a>
                      </Button>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.05, rotate: 5 }} whileTap={{ scale: 0.95 }}>
                      <Button
                        size="sm"
                        variant="outline"
                        className="glass-effect hover:glow-effect bg-transparent"
                        asChild
                      >
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <Github className="w-4 h-4" />
                        </a>
                      </Button>
                    </motion.div>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="glass-effect rounded-3xl p-8 glow-effect"
        >
          <motion.h3
            className="text-3xl font-bold mb-8 text-center neon-text"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-secondary">
              Upcoming Projects
            </span>
          </motion.h3>
          <div className="grid md:grid-cols-3 gap-8">
            {upcomingProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15 + 0.6,
                  type: "spring",
                  stiffness: 200,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -10,
                  scale: 1.05,
                  transition: { type: "spring", stiffness: 400, damping: 10 },
                }}
              >
                <Card className="text-center p-6 glass-effect hover:glow-effect transition-all duration-500 border-primary/20 hover:border-primary/40 relative overflow-hidden group h-full">
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-5`}
                    initial={{ scale: 0 }}
                    whileHover={{ scale: 1 }}
                    transition={{ duration: 0.3 }}
                  />

                  <CardContent className="p-0 relative z-10 h-full flex flex-col">
                    <motion.div
                      className={`w-20 h-20 bg-gradient-to-r ${project.color} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-2xl glow-effect`}
                      whileHover={{
                        rotate: 360,
                        scale: 1.1,
                      }}
                      transition={{ duration: 0.6 }}
                    >
                      <project.icon className="w-10 h-10 text-white" />
                    </motion.div>
                    <h4 className="font-bold text-xl text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                      {project.title}
                    </h4>
                    <p className="text-muted-foreground mb-6 text-pretty group-hover:text-foreground/80 transition-colors duration-300 flex-1">
                      {project.description}
                    </p>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    >
                      <Badge className={`bg-gradient-to-r ${project.color} text-white border-none shadow-lg px-4 py-2`}>
                        {project.status}
                      </Badge>
                    </motion.div>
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
