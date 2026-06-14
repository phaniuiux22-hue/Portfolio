'use client'

import { motion } from 'framer-motion'
import { portfolioData } from '@/constants/portfolio-data'
import { Briefcase, MapPin, Calendar } from 'lucide-react'

const Experience = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="experience" className="py-10 bg-gradient-to-b from-transparent to-primary-50/5 dark:to-primary-950/5">
      <div className="container-custom">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
        >
          {/* Section Title */}
          <div className="mb-16">
            <h2 className="section-title">Professional Experience</h2>
          </div>

          {/* Experience Box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6 p-8 rounded-lg bg-accent/5"
          >
            <div className="space-y-8">
              {portfolioData.experience.map((exp) => (
                <motion.div
                  key={exp.id}
                  variants={itemVariants}
                  className="space-y-4"
                >
                  {/* Content */}
                  <div>
                    <h3 className="text-2xl font-bold text-gradient">{exp.title}</h3>
                    <p className="text-lg font-semibold text-foreground">{exp.company}</p>
                  </div>

                  {/* Meta Information */}
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      {exp.duration}
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      {exp.location}
                    </div>
                    <div className="flex items-center gap-2">
                      <Briefcase className="w-4 h-4" />
                      {exp.type}
                    </div>
                  </div>

                  <p className="text-muted-foreground">{exp.description}</p>

                  {/* Responsibilities */}
                  <div>
                    <h4 className="font-semibold mb-3 text-foreground">Key Responsibilities</h4>
                    <ul className="space-y-2">
                      {exp.responsibilities.map((resp, idx) => (
                        <li key={idx} className="flex gap-3 text-muted-foreground">
                          <span className="text-primary-500 font-bold">▪</span>
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Achievements */}
                  {exp.achievements && exp.achievements.length > 0 && (
                    <div>
                      <h4 className="font-semibold mb-3 text-foreground">Key Achievements</h4>
                      <ul className="space-y-2">
                        {exp.achievements.map((ach, idx) => (
                          <li key={idx} className="flex gap-3 text-muted-foreground">
                            <span className="text-accent font-bold">✓</span>
                            <span>{ach}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience
