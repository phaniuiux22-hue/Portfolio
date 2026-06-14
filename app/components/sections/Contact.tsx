'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { portfolioData } from '@/constants/portfolio-data'
import { Mail, Phone, MapPin, Linkedin, Dribbble, Send } from 'lucide-react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('loading')

    try {
      // Simulate form submission
      await new Promise((resolve) => setTimeout(resolve, 1000))
      setSubmitStatus('success')
      setFormData({ name: '', email: '', subject: '', message: '' })

      setTimeout(() => setSubmitStatus('idle'), 3000)
    } catch (error) {
      setSubmitStatus('error')
      setTimeout(() => setSubmitStatus('idle'), 3000)
    } finally {
      setIsSubmitting(false)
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

  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
      value: portfolioData.personal.email,
      href: `mailto:${portfolioData.personal.email}`,
    },
    {
      icon: Phone,
      label: 'Phone',
      value: portfolioData.personal.phone,
      href: `tel:${portfolioData.personal.phone}`,
    },
    {
      icon: MapPin,
      label: 'Location',
      value: portfolioData.personal.location,
      href: '#',
    },
  ]

  return (
    <section id="contact" className="py-10">
      <div className="container-custom">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
        >
          {/* Section Title */}
          <div className="mb-16 text-center">
            <h2 className="section-title">Get In Touch</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Contact Cards */}
            {contactMethods.map((method) => {
              const Icon = method.icon
              return (
                <motion.a
                  key={method.label}
                  href={method.href}
                  variants={itemVariants}
                  className="p-6 rounded-lg border border-border bg-card hover:border-primary-500 transition-all duration-300 text-center group"
                >
                  <Icon className="w-8 h-8 mx-auto mb-4 text-primary-500 group-hover:scale-110 transition-transform" />
                  <h3 className="font-semibold mb-2 text-foreground">{method.label}</h3>
                  <p className="text-muted-foreground hover:text-primary-500 transition-colors">{method.value}</p>
                </motion.a>
              )
            })}
          </div>

          {/* Form & Info */}
          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {/* Contact Form */}
            <motion.div variants={itemVariants}>
              <h3 className="text-2xl font-bold mb-6 text-gradient">Send me a message</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-card border border-border focus:border-primary-500 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-card border border-border focus:border-primary-500 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <input
                    type="text"
                    name="subject"
                    placeholder="Subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-card border border-border focus:border-primary-500 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <textarea
                    name="message"
                    placeholder="Your Message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg bg-card border border-border focus:border-primary-500 focus:outline-none transition-colors resize-none"
                  />
                </div>

                {submitStatus === 'success' && (
                  <p className="text-green-600 dark:text-green-400 text-sm font-medium">
                    ✓ Thank you! I'll get back to you soon.
                  </p>
                )}
                {submitStatus === 'error' && (
                  <p className="text-red-600 dark:text-red-400 text-sm font-medium">
                    ✗ Something went wrong. Please try again.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full button-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  <Send className="w-4 h-4 mr-2" />
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </motion.div>

            {/* Info & Social */}
            <motion.div variants={itemVariants} className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold mb-6 text-gradient">Let's connect</h3>
                <p className="text-muted-foreground mb-6">
                  I'm always interested in hearing about new projects and opportunities. Feel free to reach out through
                  any of the contact methods above.
                </p>
                <p className="text-sm text-muted-foreground mb-6">
                  <strong>Response time:</strong> I typically respond within 24 hours.
                </p>
              </div>

              {/* Social Links */}
              <div>
                <h4 className="font-semibold mb-4 text-foreground">Connect on Social Media</h4>
                <div className="flex gap-4">
                  <a
                    href={portfolioData.personal.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 flex items-center justify-center rounded-lg bg-card border border-border hover:border-primary-500 hover:bg-primary-500/10 transition-all"
                  >
                    <Linkedin className="w-5 h-5 text-primary-500" />
                  </a>
                  <a
                    href={portfolioData.personal.socials.behance}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 flex items-center justify-center rounded-lg bg-card border border-border hover:border-accent hover:bg-accent/10 transition-all"
                  >
                    <Dribbble className="w-5 h-5 text-accent" />
                  </a>
                </div>
              </div>

              {/* Availability */}
              <div className="p-4 rounded-lg bg-primary-500/5 border border-primary-500/20">
                <p className="text-sm font-semibold text-primary-600 dark:text-primary-400 mb-1">Availability</p>
                <p className="text-sm text-muted-foreground">
                  {portfolioData.contact.availability}
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
