'use client'

import { motion } from 'framer-motion'
import {
  Lightbulb,
  Users,
  Layers,
  BarChart3,
  Zap,
  Share2,
  Figma,
  Palette,
  Grid3x3,
  Code2,
  MessageSquare,
  Eye,
  PenTool,
  Box,
  Image,
  Container,
  Phone,
  GitBranch,
} from 'lucide-react'
import { portfolioData } from '@/constants/portfolio-data'

// Icon mapping for UX skills
const uxIcons: Record<string, React.ReactNode> = {
  'User Research': <Users className="w-6 h-6" />,
  'Personas & Journeys': <MessageSquare className="w-6 h-6" />,
  'Information Architecture': <GitBranch className="w-6 h-6" />,
  'User Flows': <Share2 className="w-6 h-6" />,
  'Wireframing': <Grid3x3 className="w-6 h-6" />,
  'Prototyping': <Box className="w-6 h-6" />,
  'Usability Testing': <Eye className="w-6 h-6" />,
  'Accessibility (A11y)': <Zap className="w-6 h-6" />,
}

// Icon mapping for UI skills
const uiIcons: Record<string, React.ReactNode> = {
  'Design Systems': <Container className="w-6 h-6" />,
  'Responsive Design': <Phone className="w-6 h-6" />,
  'Mobile Design': <Phone className="w-6 h-6" />,
  'Dashboard Design': <BarChart3 className="w-6 h-6" />,
  'Interaction Design': <Zap className="w-6 h-6" />,
  'Visual Design': <Palette className="w-6 h-6" />,
  'Icon Design': <Lightbulb className="w-6 h-6" />,
  'Typography': <PenTool className="w-6 h-6" />,
}

// Icon mapping for tools - Using tool-specific icons
const toolIcons: Record<string, React.ReactNode> = {
  'Figma': <Figma className="w-6 h-6" />,
  'Adobe XD': <Box className="w-6 h-6" />,
  'Sketch': <PenTool className="w-6 h-6" />,
  'Adobe Photoshop': <Image className="w-6 h-6" />,
  'Framer': <GitBranch className="w-6 h-6" />,
  'ProtoPie': <Zap className="w-6 h-6" />,
  'Miro': <Container className="w-6 h-6" />,
  'Invision': <Eye className="w-6 h-6" />,
  'Balsamiq': <Grid3x3 className="w-6 h-6" />,
  'Canva': <Palette className="w-6 h-6" />,
}

const SkillItem = ({ name, icon }: { name: string; icon: React.ReactNode }) => {
  return (
    <motion.div
      whileHover={{ y: -8, boxShadow: '0 10px 30px rgba(14, 165, 233, 0.3)' }}
      whileTap={{ scale: 0.95 }}
      className="flex flex-col items-center gap-3 p-4 rounded-lg bg-accent/5 hover:bg-accent/10 transition-all cursor-pointer border border-accent/20 hover:border-accent/50"
    >
      <motion.div
        className="text-accent"
        whileHover={{ rotate: 360, scale: 1.2 }}
        transition={{ duration: 0.6 }}
      >
        {icon}
      </motion.div>
      <p className="text-sm font-medium text-foreground text-center">{name}</p>
    </motion.div>
  )
}

const SkillCategory = ({
  title,
  description,
  skills,
  iconMap,
}: {
  title: string
  description: string
  skills: Array<{ name: string; level: number }>
  iconMap: Record<string, React.ReactNode>
}) => {
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <motion.div variants={itemVariants} className="space-y-6">
      <div className="text-center">
        <h3 className="text-2xl font-bold text-gradient mb-2 text-center">{title}</h3>
        <p className="text-muted-foreground">{description}</p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-3 md:gap-4">
        {skills.map((skill) => (
          <SkillItem key={skill.name} name={skill.name} icon={iconMap[skill.name]} />
        ))}
      </div>
    </motion.div>
  )
}

const Skills = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  return (
    <section id="skills" className="py-10">
      <div className="container-custom">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
        >
          {/* Section Title */}
          <div className="mb-16">
            <h2 className="section-title">Skills & Expertise</h2>
          </div>

          {/* UX Skills */}
          <div className="mb-16">
            <SkillCategory
              title="UX Design Skills"
              description="User-centered design expertise focused on research, strategy, and user experience optimization"
              skills={portfolioData.skills.ux}
              iconMap={uxIcons}
            />
          </div>

          {/* UI Skills */}
          <div className="mb-16">
            <SkillCategory
              title="UI Design Skills"
              description="Visual and interaction design capabilities for creating beautiful and intuitive interfaces"
              skills={portfolioData.skills.ui}
              iconMap={uiIcons}
            />
          </div>

          {/* Tools */}
          <div className="mb-16">
            <SkillCategory
              title="Design Tools & Software"
              description="Proficient with industry-standard tools for wireframing, prototyping, and design production"
              skills={portfolioData.skills.tools}
              iconMap={toolIcons}
            />
          </div>

          {/* Methodologies */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6 p-8 rounded-lg bg-accent/5"
          >
            <div>
              <h3 className="text-2xl font-bold text-gradient mb-2 text-center">Methodologies & Frameworks</h3>
            </div>
            <div className="flex flex-wrap gap-3 justify-center">
              {portfolioData.skills.methodologies.map((method) => (
                <motion.span
                  key={method}
                  whileHover={{ scale: 1.05 }}
                  className="px-4 py-2 rounded-full bg-accent/20 text-accent font-medium text-sm hover:bg-accent/30 transition-all"
                >
                  {method}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
