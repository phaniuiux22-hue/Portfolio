'use client'

import { Linkedin, Dribbble, Mail } from 'lucide-react'
import { portfolioData } from '@/constants/portfolio-data'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ]

  const socialLinks = [
    { icon: Linkedin, href: portfolioData.personal.socials.linkedin, label: 'LinkedIn' },
    { icon: Dribbble, href: portfolioData.personal.socials.behance, label: 'Behance' },
    { icon: Mail, href: `mailto:${portfolioData.personal.email}`, label: 'Email' },
  ]

  return (
    <footer className="border-t border-border bg-card">
      <div className="container-custom py-12">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold text-gradient mb-4">Phani Araja</h3>
            <p className="text-sm text-muted-foreground">
              UI/UX Designer creating intuitive and beautiful digital experiences.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Navigation</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary-500 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Contact</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href={`mailto:${portfolioData.personal.email}`}
                  className="text-sm text-muted-foreground hover:text-primary-500 transition-colors break-all"
                >
                  {portfolioData.personal.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${portfolioData.personal.phone}`}
                  className="text-sm text-muted-foreground hover:text-primary-500 transition-colors"
                >
                  {portfolioData.personal.phone}
                </a>
              </li>
              <li>
                <p className="text-sm text-muted-foreground">{portfolioData.personal.location}</p>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Social</h4>
            <div className="flex gap-3">
              {socialLinks.map((link) => {
                const Icon = link.icon
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 flex items-center justify-center rounded-lg bg-muted hover:bg-primary-500 hover:text-white transition-all"
                    aria-label={link.label}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border pt-8">
          {/* Bottom Section */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © {currentYear} {portfolioData.personal.name}. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-xs text-muted-foreground hover:text-primary-500 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-xs text-muted-foreground hover:text-primary-500 transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
