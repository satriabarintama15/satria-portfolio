import { motion } from 'framer-motion'
import { ArrowRight, Download, Mail } from 'lucide-react'
import { assets, links, stats } from '../data/content'
import { GitHubIcon, LinkedInIcon, TableauIcon } from './icons/BrandIcons'
import { EASE, groupVariants, itemVariants } from './motion/variants'

const iconBtn = 'pill h-11 w-11'

const portraitVariants = {
  hidden: { opacity: 0, y: 24, filter: 'blur(4px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.7, ease: EASE, delay: 0.45 },
    transitionEnd: { filter: 'none' },
  },
}

export default function Hero() {
  return (
    <section
      id="overview"
      className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-32 sm:px-6 sm:pt-40 lg:grid-cols-2 lg:gap-14"
    >
      <motion.div className="min-w-0" variants={groupVariants(0.1, 0.05)} initial="hidden" animate="show">
        <motion.p
          variants={itemVariants}
          className="pill inline-flex max-w-full items-center gap-2 px-4 py-1.5 text-xs font-medium text-zinc-200 sm:text-sm"
        >
          <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
          <span>Open to New Opportunities • Jakarta / Remote</span>
        </motion.p>
        <motion.h1 variants={itemVariants} className="mt-6 text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
          Satria Barintama Suryaputra
        </motion.h1>
        <motion.p variants={itemVariants} className="mt-3 text-lg font-semibold text-zinc-300 sm:text-xl">
          Data Analyst &amp; Machine Learning Enthusiast
        </motion.p>
        <motion.p variants={itemVariants} className="mt-6 max-w-xl text-base leading-relaxed text-zinc-200">
          Information Systems undergraduate at Universitas Nasional focusing on data analytics, machine learning with
          Python, and Business Intelligence dashboards in Tableau. Experienced in cleaning multi-source datasets,
          building predictive models, and presenting structured findings for decision-making.
        </motion.p>
        <motion.div variants={itemVariants} className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="btn-primary px-6 py-3 text-sm">
            Explore Projects <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a href={assets.cv} download className="pill px-6 py-3 text-sm font-semibold">
            <Download className="h-4 w-4" aria-hidden="true" /> Download CV (PDF)
          </a>
        </motion.div>
        <motion.div variants={itemVariants} className="mt-6 flex flex-wrap gap-3">
          <a className={iconBtn} href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <LinkedInIcon className="h-5 w-5" />
          </a>
          <a className={iconBtn} href={links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <GitHubIcon className="h-5 w-5" />
          </a>
          <a className={iconBtn} href={links.tableauProfile} target="_blank" rel="noopener noreferrer" aria-label="Tableau Public">
            <TableauIcon className="h-5 w-5" />
          </a>
          <a className={iconBtn} href={`mailto:${links.email}`} aria-label="Email">
            <Mail className="h-5 w-5" />
          </a>
        </motion.div>
      </motion.div>

      <motion.div className="glass min-w-0 p-4 sm:p-5" variants={portraitVariants} initial="hidden" animate="show">
        <div className="relative aspect-square overflow-hidden rounded-2xl border border-white/15">
          <img
            src={assets.profile}
            alt="Portrait of Satria Barintama Suryaputra"
            width={1212}
            height={1297}
            className="h-full w-full object-cover object-top"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent" />
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.value} className="rounded-2xl border border-white/[0.10] bg-white/[0.05] p-3">
              <p className="text-xl font-bold text-white">{s.value}</p>
              <p className="mt-1 text-xs leading-snug text-zinc-400">{s.label}</p>
            </div>
          ))}
        </div>
        <a href="#superstore-dashboard" className="pill mt-4 px-4 py-2 text-xs font-medium sm:text-sm">
          View Interactive Superstore Dashboard <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </motion.div>
    </section>
  )
}
