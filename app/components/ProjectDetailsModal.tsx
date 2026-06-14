'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { X, ExternalLink, Github, Figma } from 'lucide-react'

interface Project {
  id: number
  title: string
  subtitle: string
  description: string
  longDescription: string
  features: string[]
  technologies: string[]
  challenges: string[]
  solutions: string[]
  link: string
  images: string[]
}

interface ProjectDetailsModalProps {
  project: Project | null
  isOpen: boolean
  onClose: () => void
  onNext?: () => void
}

const ProjectDetailsModal = ({ project, isOpen, onClose, onNext }: ProjectDetailsModalProps) => {
  if (!project) return null

  const modalVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.3 } },
    exit: { opacity: 0, transition: { duration: 0.2 } },
  }

  const contentVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.4, type: 'spring', stiffness: 300, damping: 30 },
    },
    exit: { opacity: 0, scale: 0.9, y: 20, transition: { duration: 0.2 } },
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={modalVariants}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            variants={contentVariants}
            className="bg-card rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl shadow-accent/30"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="sticky top-0 bg-card/95 backdrop-blur-sm p-6 flex items-start justify-between border-b border-accent/10">
              <div className="flex-1">
                <h2 className="text-3xl font-bold text-gradient mb-2">{project.title}</h2>
                <p className="text-muted-foreground">{project.subtitle}</p>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-primary-500/10 rounded-lg transition-colors ml-4 flex-shrink-0"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-8">
              {/* Overview */}
              <div>
                <h3 className="text-xl font-bold text-foreground mb-3">Project Overview</h3>
                <p className="text-muted-foreground leading-relaxed">{project.longDescription}</p>
              </div>

              {/* Key Features */}
              <div>
                <h3 className="text-xl font-bold text-foreground mb-4">Key Features</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {project.features.map((feature, index) => (
                    <div key={index} className="flex gap-3 p-3 rounded-lg bg-accent/5 hover:bg-accent/10 transition-all">
                      <span className="text-accent font-bold flex-shrink-0">✓</span>
                      <span className="text-muted-foreground text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies */}
              <div>
                <h3 className="text-xl font-bold text-foreground mb-3">Technologies & Tools</h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-4 py-2 rounded-full bg-gradient-to-r from-primary-500/20 to-accent/20 border border-primary-500/30 text-sm font-medium text-primary-600 dark:text-primary-400 hover:border-primary-500/50 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Challenges & Solutions */}
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-4">Challenges</h3>
                  <ul className="space-y-3">
                    {project.challenges.map((challenge, index) => (
                      <li key={index} className="flex gap-3">
                        <span className="text-accent/60 font-bold flex-shrink-0">→</span>
                        <span className="text-muted-foreground text-sm">{challenge}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground mb-4">Solutions</h3>
                  <ul className="space-y-3">
                    {project.solutions.map((solution, index) => (
                      <li key={index} className="flex gap-3">
                        <span className="text-accent font-bold flex-shrink-0">✓</span>
                        <span className="text-muted-foreground text-sm">{solution}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Project Links */}
              <div className="border-t border-accent/10 pt-6 flex justify-between items-center">
                <div className="flex gap-3">
                  {project.link && project.link !== '#' && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-6 py-3 bg-accent text-background font-semibold rounded-lg hover:shadow-lg hover:shadow-accent/50 transition-all"
                    >
                      <ExternalLink className="w-4 h-4" />
                      View Project
                    </a>
                  )}
                </div>
                {onNext && (
                  <button
                    onClick={onNext}
                    className="flex items-center gap-2 px-6 py-3 bg-muted/20 text-foreground font-semibold rounded-lg hover:bg-muted/30 transition-all"
                  >
                    <span>Next Project</span>
                    <ExternalLink className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default ProjectDetailsModal
