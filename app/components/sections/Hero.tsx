'use client'

import { motion } from 'framer-motion'
import { ArrowDown, Download, Github, Linkedin } from 'lucide-react'
import { portfolioData } from '@/constants/portfolio-data'

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  const titleVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1, ease: 'easeOut' },
    },
  }

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8, rotateY: -20 },
    visible: {
      opacity: 1,
      scale: 1,
      rotateY: 0,
      transition: { duration: 1, ease: 'easeOut' },
    },
  }

  const floatingVariants = {
    animate: {
      y: [0, -20, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  }

  const glowVariants = {
    animate: {
      boxShadow: [
        '0 0 20px rgba(59, 130, 246, 0.3)',
        '0 0 40px rgba(59, 130, 246, 0.6)',
        '0 0 20px rgba(59, 130, 246, 0.3)',
      ],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 sm:pt-24 md:pt-32 pb-6 sm:pb-8 md:pb-10 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-radial-corner from-primary-500/10 to-transparent pointer-events-none" />

      <div className="container-custom relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-center max-w-6xl mx-auto px-4 sm:px-6"
        >
          {/* TEXT ON LEFT */}
          <div className="space-y-6">
            {/* Name */}
            <motion.h1 variants={titleVariants} className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 bg-gradient-to-r from-white via-[#00C8FF] to-white bg-clip-text text-transparent">
              {portfolioData.personal.name}
            </motion.h1>

            {/* Title */}
            <motion.div variants={itemVariants} className="relative inline-block">
              <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-gradient font-semibold mb-6 relative z-10">
                {portfolioData.personal.title}
              </p>
              <motion.div
                className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 to-accent"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              />
            </motion.div>

            {/* Description */}
            <motion.p variants={itemVariants} className="text-lg text-muted-foreground mb-8">
              {portfolioData.personal.bio}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 mb-12">
              <a href="#contact" className="button-primary">
                <span>Get In Touch</span>
              </a>
              <a href="#projects" className="button-secondary">
                <span>View My Work</span>
              </a>
              <a
                href="/images/Phani__Resume.pdf"
                download="Phani_Resume.pdf"
                className="button-ghost"
              >
                <Download className="w-5 h-5 mr-2" />
                <span>Download CV</span>
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div variants={itemVariants} className="flex gap-6">
              <a
                href={portfolioData.personal.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 flex items-center justify-center rounded-full bg-muted/30 border border-accent/30 hover:bg-accent/20 hover:border-accent text-accent transition-all duration-300"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={portfolioData.personal.socials.behance}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 flex items-center justify-center rounded-full bg-muted/30 border border-accent/30 hover:bg-accent/20 hover:border-accent text-accent transition-all duration-300"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={portfolioData.personal.socials.behance}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 flex items-center justify-center rounded-full bg-muted/30 border border-accent/30 hover:bg-accent/20 hover:border-accent text-accent transition-all duration-300"
              >
                <span className="text-sm font-bold">@</span>
              </a>
            </motion.div>
          </div>

          {/* IMAGE ON RIGHT */}
          <motion.div variants={imageVariants} className="flex items-center justify-center">
            <motion.div className="relative w-full max-w-md" variants={floatingVariants} animate="animate">
              <motion.div
                variants={glowVariants}
                animate="animate"
                className="absolute inset-0 rounded-full"
              />
              <img
                src="/images/Group 1000001578.svg"
                alt="Phani - UI/UX Designer"
                className="w-full h-auto drop-shadow-lg relative z-10"
                style={{
                  filter: 'drop-shadow(0 30px 60px rgba(14, 165, 233, 0.4))',
                  maxHeight: '600px',
                  objectFit: 'contain',
                }}
              />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          variants={itemVariants}
          className="mt-16 flex justify-center animate-bounce"
        >
          <button
            onClick={() => scrollToSection('about')}
            className="flex flex-col items-center text-muted-foreground hover:text-foreground transition-colors"
          >
            <span className="text-sm mb-2">Scroll to explore</span>
            <ArrowDown className="w-5 h-5" />
          </button>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
