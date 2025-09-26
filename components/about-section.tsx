"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Code, Brain, BookOpen, Zap, Cpu, Database } from "lucide-react"

export function AboutSection() {
  const highlights = [
    {
      icon: Code,
      title: "Web Developer",
      description: "Building modern web applications with React, Node.js, and cutting-edge technologies",
      gradient: "from-primary to-secondary",
    },
    {
      icon: Brain,
      title: "Programmer",
      description: "Passionate about C++ programming and solving complex algorithmic challenges",
      gradient: "from-secondary to-accent",
    },
    {
      icon: BookOpen,
      title: "Tech Explorer",
      description: "Continuously exploring new technologies like AWS, MySQL, and modern development practices",
      gradient: "from-accent to-primary",
    },
  ]

  const techIcons = [
    { Icon: Code, delay: 0, position: { top: "20%", left: "10%" } },
    { Icon: Cpu, delay: 1, position: { top: "60%", right: "15%" } },
    { Icon: Database, delay: 2, position: { bottom: "30%", left: "20%" } },
    { Icon: Zap, delay: 3, position: { top: "40%", right: "25%" } },
  ]

  return (
    <section
      id="about"
      className="py-20 bg-gradient-to-br from-background via-muted/10 to-background relative overflow-hidden"
    >
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.05)_1px,transparent_1px)] bg-[size:100px_100px]" />

        {techIcons.map(({ Icon, delay, position }, index) => (
          <motion.div
            key={index}
            className="absolute opacity-20"
            style={position}
            initial={{ opacity: 0, scale: 0, rotate: -180 }}
            animate={{
              opacity: [0, 0.2, 0],
              scale: [0, 1, 0],
              rotate: [0, 360],
            }}
            transition={{
              duration: 8,
              repeat: Number.POSITIVE_INFINITY,
              delay: delay * 2,
              ease: "easeInOut",
            }}
          >
            <Icon className="w-12 h-12 text-primary" />
          </motion.div>
        ))}

        <motion.div
          className="absolute top-40 left-10 w-72 h-72 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full blur-3xl"
          animate={{
            x: [0, 50, 0],
            y: [0, -30, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 12,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-l from-accent/15 to-primary/15 rounded-full blur-3xl"
          animate={{
            x: [0, -40, 0],
            y: [0, 20, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 15,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 3,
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
              About Me
            </span>
          </motion.h2>
          <motion.div
            className="w-24 h-1 bg-gradient-to-r from-primary via-accent to-secondary mx-auto glow-effect"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50, scale: 0.9 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true }}
            className="flex justify-center lg:justify-start"
          >
            <div className="relative">
              <motion.div
                className="w-80 h-80 rounded-3xl glass-effect glow-effect flex items-center justify-center relative overflow-hidden"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                {Array.from({ length: 12 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-primary/60 rounded-full"
                    style={{
                      left: `${15 + i * 6}%`,
                      top: `${10 + i * 7}%`,
                    }}
                    animate={{
                      y: [0, -30, 0],
                      opacity: [0.3, 1, 0.3],
                      scale: [1, 1.5, 1],
                    }}
                    transition={{
                      duration: 4 + i * 0.3,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "easeInOut",
                      delay: i * 0.2,
                    }}
                  />
                ))}

                <motion.img
                  src="/profile.jpg"
                  alt="Suraj Verma"
                  className="w-72 h-72 rounded-2xl object-cover shadow-2xl relative z-10"
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                />

                <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 320 320">
                  <motion.path
                    d="M50 50 L270 50 L270 270 L50 270 Z"
                    stroke="rgba(59, 130, 246, 0.3)"
                    strokeWidth="1"
                    fill="none"
                    strokeDasharray="5,5"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                  />
                </svg>
              </motion.div>

              <motion.div
                className="absolute -bottom-6 -right-6 w-28 h-28 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center shadow-2xl glow-effect"
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.6,
                  type: "spring",
                  stiffness: 200,
                }}
                viewport={{ once: true }}
                whileHover={{
                  scale: 1.1,
                  rotate: 360,
                  transition: { duration: 0.6 },
                }}
              >
                <Code className="w-14 h-14 text-white" />
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="glass-effect rounded-2xl p-8 glow-effect">
              <motion.p
                className="text-lg text-foreground leading-relaxed text-pretty mb-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                I am a Computer Engineering student at{" "}
                <span className="text-primary font-semibold">Madan Mohan Malaviya College, Gorakhpur</span>, currently
                in my 2nd semester. I'm passionate about C++ programming, web development, and problem-solving.
              </motion.p>
              <motion.p
                className="text-lg text-muted-foreground leading-relaxed text-pretty"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
              >
                My journey in technology is driven by curiosity and a desire to create meaningful solutions. I believe
                in continuous learning and staying updated with the latest industry trends.
              </motion.p>
            </div>

            <div className="grid gap-6">
              {highlights.map((highlight, index) => (
                <motion.div
                  key={highlight.title}
                  initial={{ opacity: 0, x: 30, scale: 0.9 }}
                  whileInView={{ opacity: 1, x: 0, scale: 1 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.15 + 0.6,
                    type: "spring",
                    stiffness: 200,
                  }}
                  viewport={{ once: true }}
                  whileHover={{
                    x: 10,
                    scale: 1.02,
                    transition: { type: "spring", stiffness: 400, damping: 10 },
                  }}
                >
                  <Card className="glass-effect hover:glow-effect transition-all duration-500 border-primary/20 hover:border-primary/40 relative overflow-hidden group">
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-r ${highlight.gradient} opacity-0 group-hover:opacity-10`}
                      initial={{ scale: 0 }}
                      whileHover={{ scale: 1 }}
                      transition={{ duration: 0.3 }}
                    />

                    <CardContent className="p-6 relative z-10 flex items-center space-x-4">
                      <motion.div
                        className={`w-16 h-16 bg-gradient-to-r ${highlight.gradient} rounded-xl flex items-center justify-center shadow-lg`}
                        whileHover={{
                          rotate: [0, -5, 5, 0],
                          scale: 1.1,
                        }}
                        transition={{ duration: 0.5 }}
                      >
                        <highlight.icon className="w-8 h-8 text-white" />
                      </motion.div>
                      <div className="flex-1">
                        <h3 className="font-bold text-xl text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                          {highlight.title}
                        </h3>
                        <p className="text-muted-foreground text-pretty group-hover:text-foreground/80 transition-colors duration-300">
                          {highlight.description}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
