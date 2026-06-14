'use client'

import { motion } from 'framer-motion'
import { portfolioData } from '@/constants/portfolio-data'
import { BookOpen, Award, MapPin, Calendar } from 'lucide-react'

const Education = () => {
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="education" className="py-10">
      <div className="container-custom">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
        >
          {/* Section Title */}
          <div className="mb-16">
            <h2 className="section-title">Education & Certifications</h2>
          </div>

          {/* Grid */}
          <div className="grid gap-6">
  {portfolioData.education.map((edu, index) => {
    const cert = portfolioData.certifications[index];

    return (
      <div key={edu.id} className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 items-stretch px-4 sm:px-6">
        {/* Education Card */}
        <motion.div
          variants={itemVariants}
          whileHover={{ y: -8, boxShadow: '0 10px 30px rgba(14, 165, 233, 0.3)' }}
          whileTap={{ scale: 0.95 }}
          className="p-6 rounded-lg bg-card/50 hover:bg-card/80 transition-all shadow-lg shadow-accent/10 hover:shadow-accent/20 flex flex-col h-full cursor-pointer"
        >
          <div className="flex gap-4 mb-4">
            <BookOpen className="w-6 h-6 text-primary-500 flex-shrink-0 mt-1" />
            <div className="flex-1">
              <h4 className="text-xl font-bold text-white mb-1">
                {edu.degree}
              </h4>
              <p className="font-semibold text-foreground mb-2">
                {edu.institution}
              </p>
              <div className="flex gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {edu.location}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {edu.year}
                </span>
              </div>
            </div>
          </div>

          <ul className="space-y-2 text-sm text-muted-foreground">
            {edu.highlights?.map((highlight, idx) => (
              <li key={idx}>• {highlight}</li>
            ))}
          </ul>
        </motion.div>

        {/* Certification Card */}
        {cert && (
          <motion.div
            variants={itemVariants}
            whileHover={{ y: -8, boxShadow: '0 10px 30px rgba(14, 165, 233, 0.3)' }}
            whileTap={{ scale: 0.95 }}
            className="p-6 rounded-lg bg-card/50 hover:bg-card/80 transition-all shadow-lg shadow-accent/10 hover:shadow-accent/20 flex flex-col h-full cursor-pointer"
          >
            <div className="flex gap-4 mb-4">
              <Award className="w-6 h-6 text-primary-500 flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h4 className="text-xl font-bold text-white mb-1">
                  {cert.title}
                </h4>
                <p className="font-semibold text-foreground mb-2">
                  {cert.issuer}
                </p>
                <div className="flex gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {cert.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {cert.date}
                  </span>
                </div>
              </div>
            </div>

            <p className="text-muted-foreground text-sm mb-3">
              {cert.description}
            </p>

            <div className="space-y-1 text-sm">
              {cert.skills.map((skill, idx) => (
                <p key={idx} className="text-muted-foreground">
                  • {skill}
                </p>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    );
  })}
</div>
        </motion.div>
      </div>
    </section>
  )
}

export default Education
