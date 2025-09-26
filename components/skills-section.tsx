"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Code, Database, Globe, Zap, Cpu, Server, GitBranch, Layers, Terminal } from "lucide-react"

export function SkillsSection() {
  const skills = [
    {
      name: "C++",
      level: 90,
      icon: Code,
      color: "from-blue-500 to-blue-600",
      description: "Advanced programming & algorithms",
    },
    {
      name: "JavaScript",
      level: 80,
      icon: Zap,
      color: "from-yellow-500 to-yellow-600",
      description: "Modern ES6+ & frameworks",
    },
    {
      name: "React.js",
      level: 80,
      icon: Layers,
      color: "from-cyan-500 to-cyan-600",
      description: "Component-based UI development",
    },
    {
      name: "HTML/CSS",
      level: 95,
      icon: Globe,
      color: "from-orange-500 to-orange-600",
      description: "Responsive web design",
    },
    {
      name: "C",
      level: 85,
      icon: Terminal,
      color: "from-gray-500 to-gray-600",
      description: "System programming",
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  }

  return (
    <section
      id="skills"
      className="py-20 bg-gradient-to-br from-muted/20 via-background to-muted/20 relative overflow-hidden"
    >
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_2px,transparent_2px),linear-gradient(90deg,rgba(59,130,246,0.03)_2px,transparent_2px)] bg-[size:60px_60px]" />

        <motion.div
          className="absolute top-20 right-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 10,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="absolute bottom-40 left-20 w-80 h-80 bg-accent/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 12,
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
              Skills & Technologies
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
            Here are the technologies and programming languages I work with to bring ideas to life
          </motion.p>
        </motion.div>

        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              variants={itemVariants}
              whileHover={{
                scale: 1.05,
                y: -10,
                transition: { type: "spring", stiffness: 300, damping: 20 },
              }}
              whileTap={{ scale: 0.95 }}
            >
              <Card className="group glass-effect hover:glow-effect transition-all duration-500 border-primary/20 hover:border-primary/40 relative overflow-hidden h-full">
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-10`}
                  initial={{ scale: 0, opacity: 0 }}
                  whileHover={{ scale: 1, opacity: 0.1 }}
                  transition={{ duration: 0.3 }}
                />

                <CardContent className="p-6 relative z-10 h-full flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <motion.div
                        className={`w-12 h-12 bg-gradient-to-r ${skill.color} rounded-xl flex items-center justify-center shadow-lg`}
                        whileHover={{
                          scale: 1.2,
                          rotate: [0, -10, 10, 0],
                          transition: { duration: 0.5 },
                        }}
                      >
                        <skill.icon className="w-6 h-6 text-white" />
                      </motion.div>
                      <div>
                        <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors duration-300">
                          {skill.name}
                        </h3>
                        <p className="text-xs text-muted-foreground group-hover:text-foreground/70 transition-colors duration-300">
                          {skill.description}
                        </p>
                      </div>
                    </div>
                    <motion.span
                      className="text-lg font-bold text-muted-foreground group-hover:text-primary transition-colors duration-300"
                      initial={{ opacity: 0.7 }}
                      whileHover={{ opacity: 1, scale: 1.1 }}
                    >
                      {skill.level}%
                    </motion.span>
                  </div>

                  <div className="w-full bg-muted/50 rounded-full h-3 overflow-hidden relative mb-4">
                    <motion.div
                      className={`h-full bg-gradient-to-r ${skill.color} rounded-full relative shadow-lg`}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{
                        duration: 1.5,
                        delay: index * 0.1 + 0.5,
                        ease: "easeOut",
                      }}
                      viewport={{ once: true }}
                    >
                      <motion.div
                        className="absolute inset-0 bg-white/40 rounded-full"
                        animate={{ x: ["-100%", "100%"] }}
                        transition={{
                          duration: 2,
                          repeat: Number.POSITIVE_INFINITY,
                          ease: "easeInOut",
                          delay: index * 0.2,
                        }}
                      />
                    </motion.div>
                  </div>

                  <div className="flex justify-between text-xs text-muted-foreground mt-auto">
                    <span>Beginner</span>
                    <span>Expert</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <motion.div
            className="glass-effect rounded-2xl p-8 glow-effect max-w-4xl mx-auto"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
          >
            <motion.h3
              className="text-2xl font-bold text-foreground mb-6 neon-text"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
            >
              Currently Learning & Exploring
            </motion.h3>
            <div className="flex flex-wrap justify-center gap-4">
              {["Data Structures and Algorithm", "React.js"].map((tech, index) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.5, y: 20 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1 + 0.7,
                    type: "spring",
                    stiffness: 200,
                  }}
                  viewport={{ once: true }}
                  whileHover={{
                    scale: 1.1,
                    y: -5,
                    transition: { type: "spring", stiffness: 400, damping: 10 },
                  }}
                  className="px-6 py-3 glass-effect text-primary rounded-full text-sm font-bold border border-primary/30 hover:border-primary/60 hover:glow-effect transition-all duration-300 cursor-pointer relative overflow-hidden group"
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/10 to-transparent"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.6 }}
                  />
                  <span className="relative z-10">{tech}</span>
                </motion.span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
