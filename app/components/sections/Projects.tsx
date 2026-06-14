'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { portfolioData } from '@/constants/portfolio-data'
import { ExternalLink, ArrowRight } from 'lucide-react'
import ProjectDetailsModal from '../ProjectDetailsModal'

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const openModal = (project) => {
    setSelectedProject(project)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setSelectedProject(null)
  }

  const goToNextProject = () => {
    if (selectedProject) {
      const currentIndex = portfolioData.projects.findIndex((p) => p.id === selectedProject.id)
      const nextIndex = (currentIndex + 1) % portfolioData.projects.length
      setSelectedProject(portfolioData.projects[nextIndex])
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="projects" className="py-10">
      <div className="container-custom">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
        >
          {/* Section Title */}
          <div className="mb-16">
            <h2 className="section-title">My Projects</h2>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 md:gap-6">
            {portfolioData.projects.map((project, index) => (
              <motion.div
                key={project.id}
                variants={itemVariants}
                whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(14, 165, 233, 0.3)' }}
                className="group rounded-xl overflow-hidden bg-card/50 hover:bg-card/80 transition-all duration-300 shadow-lg shadow-accent/10 hover:shadow-accent/30 cursor-pointer"
              >
                {/* Project Image */}
                <div className="relative h-56 bg-gradient-to-br from-accent/20 to-primary-500/20 flex items-center justify-center overflow-hidden">
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                  <motion.div className="text-center z-10">
                    <motion.div
                      className="text-6xl mb-3"
                      whileHover={{ scale: 1.3, rotate: 12 }}
                      transition={{ duration: 0.4 }}
                    >
                      {project.icon || '📱'}
                    </motion.div>
                    <p className="text-sm text-muted-foreground">{project.subtitle}</p>
                  </motion.div>
                </div>

                {/* Project Info */}
                <div className="p-6 space-y-4">
                  {/* Title */}
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">{project.title}</h3>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {project.description}
                  </p>

                  {/* Tech Stack - Quick preview */}
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 3).map((tech, idx) => (
                      <motion.span
                        key={tech}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.1 }}
                        whileHover={{ scale: 1.1, backgroundColor: 'rgba(14, 165, 233, 0.2)' }}
                        className="px-2 py-1 rounded text-xs bg-accent/10 text-accent font-medium"
                      >
                        {tech}
                      </motion.span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-2 py-1 text-xs text-muted-foreground">
                        +{project.technologies.length - 3} more
                      </span>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-4 border-t border-accent/10">
                    <motion.button
                      onClick={() => openModal(project)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-accent text-background font-semibold rounded-lg hover:shadow-lg hover:shadow-accent/50 transition-all"
                    >
                      <span>Details</span>
                      <motion.div whileHover={{ x: 4 }}>
                        <ArrowRight className="w-4 h-4" />
                      </motion.div>
                    </motion.button>
                    {project.link && project.link !== '#' && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-muted/20 text-foreground font-semibold rounded-lg hover:bg-muted/30 transition-all"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
      <ProjectDetailsModal project={selectedProject} isOpen={isModalOpen} onClose={closeModal} onNext={goToNextProject} />
    </section>
  )
}

export default Projects
