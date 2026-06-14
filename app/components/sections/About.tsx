'use client'

import { motion } from 'framer-motion'
import { portfolioData } from '@/constants/portfolio-data'

const About = () => {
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
    <section id="about" className="py-10 bg-gradient-to-b from-transparent to-primary-50/5 dark:to-primary-950/5">
      <div className="container-custom">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
        >
          {/* Section Title */}
          <div className="mb-16">
            <h2 className="section-title">About Me</h2>
          </div>

          {/* Content Grid - Image Left, Text Right */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-stretch mb-16 max-w-6xl mx-auto px-4 sm:px-6">
            {/* Image on Left */}
            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              className="flex items-center justify-center"
            >
              <img
                src="/images/smiling-boy-using-laptop-transparent-background.png"
                alt="Phani - UI/UX Designer"
                className="w-full h-auto object-contain drop-shadow-2xl transition-transform duration-300"
                style={{
                  filter: 'drop-shadow(0 30px 60px rgba(14, 165, 233, 0.6))',
                }}
              />
            </motion.div>

            {/* Text on Right */}
            <motion.div variants={itemVariants} className="space-y-4 flex flex-col justify-center">
              <p className="text-lg text-muted-foreground leading-relaxed">
                {portfolioData.about.summary.split('\n\n')[0]}
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {portfolioData.about.summary.split('\n\n')[1]}
              </p>
            </motion.div>
          </div>

          {/* Strengths Section */}
          <motion.div variants={itemVariants} className="mt-20">
            <h3 className="text-2xl font-bold mb-6 text-white text-center">Key Strengths</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
              {portfolioData.about.strengths.map((strength, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -8, boxShadow: '0 10px 30px rgba(0, 200, 255, 0.3)' }}
                  whileTap={{ scale: 0.95 }}
                  className="flex flex-col items-center gap-3 p-4 rounded-lg bg-accent/5 hover:bg-accent/10 transition-all cursor-pointer border border-accent/20 hover:border-accent/50"
                >
                  <p className="font-semibold text-sm text-center">{strength}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
