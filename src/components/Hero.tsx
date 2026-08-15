import React from 'react';
import { motion, type Variants } from 'motion/react';
import { ArrowDown, Globe, Heart, Lightbulb, Sparkles, Terminal } from 'lucide-react';

interface HeroProps {
  onNavigateToProjects: () => void;
  onOpenContact: () => void;
}

const ease = [0.16, 1, 0.3, 1] as const;

const heroSequence: Variants = {
  hidden: {},
  visible: { transition: { delayChildren: 0.12, staggerChildren: 0.11 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 28, filter: 'blur(12px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.9, ease } },
};

const titleLine: Variants = {
  hidden: { y: '115%', rotateX: -28, opacity: 0, filter: 'blur(14px)' },
  visible: { y: '0%', rotateX: 0, opacity: 1, filter: 'blur(0px)', transition: { duration: 1.15, ease } },
};

export default function Hero({ onNavigateToProjects, onOpenContact }: HeroProps) {
  const stats = [
    { id: 'years', value: '9+', label: "Années d'expérience", desc: 'Architectures logicielles durables', icon: Terminal, color: 'text-purple-400', bgGlow: 'from-purple-500/10 to-transparent' },
    { id: 'projects', value: '20+', label: 'Projets livrés', desc: 'SaaS, métier, IA & showroom', icon: Lightbulb, color: 'text-blue-400', bgGlow: 'from-blue-500/10 to-transparent' },
    { id: 'countries', value: '3', label: 'Pays impactés', desc: 'Cameroun & international', icon: Globe, color: 'text-cyan-400', bgGlow: 'from-cyan-500/10 to-transparent' },
    { id: 'passion', value: '100%', label: 'Passion / Rigueur', desc: 'Mathématiques, physique & produit', icon: Heart, color: 'text-rose-400', bgGlow: 'from-rose-500/10 to-transparent' },
  ];

  return (
    <section id="hero-section" className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-4 pb-20 pt-32">
      <motion.div initial={{ opacity: 0, scale: .72 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 2.2, ease }} className="absolute left-1/2 top-[25%] z-0 h-[45vh] w-[70vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-purple-800/10 via-blue-700/10 to-cyan-600/8 blur-[130px]" />
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.8, delay: .5 }} className="absolute bottom-[20%] right-[10%] z-0 h-[30vh] w-[40vw] rounded-full bg-rose-500/5 blur-[120px]" />

      <motion.div variants={heroSequence} initial="hidden" animate="visible" className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center">
        <motion.div variants={rise} id="hero-badge" className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 backdrop-blur-md">
          <Sparkles className="h-3.5 w-3.5 animate-spin-slow text-cyan-400" />
          <span className="text-[10px] font-mono uppercase tracking-widest text-gray-300">Ingénieur logiciel de précision — Yaoundé / Distanciel</span>
        </motion.div>

        <div className="relative mb-6 w-full select-none text-center [perspective:1200px]">
          <motion.div initial={{ opacity: 0, scale: .75 }} animate={{ opacity: .6, scale: 1 }} transition={{ duration: 1.4, delay: .28, ease }} className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span className="text-5xl font-black uppercase tracking-tighter text-blue-500/10 blur-xl md:text-8xl lg:text-[10rem]">CODE</span>
          </motion.div>
          <h1 id="hero-slogan-main" className="relative text-4xl font-black uppercase leading-[0.9] tracking-tighter text-white sm:text-6xl md:text-8xl lg:text-[7.5rem]" style={{ fontFamily: 'var(--font-display), Inter, sans-serif' }}>
            <span className="hero-title-mask"><motion.span variants={titleLine} className="block bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent">JE TAPE DU CODE</motion.span></span>
            <span className="hero-title-mask"><motion.span variants={titleLine} className="text-stroke-thin block" style={{ WebkitTextStroke: '1px rgba(255,255,255,.5)', color: 'transparent' }}>POUR VIVRE.</motion.span></span>
          </h1>
          <motion.div className="hero-scan-sweep" initial={{ x: '-140%', opacity: 0 }} animate={{ x: '140%', opacity: [0, 1, 0] }} transition={{ duration: 1.25, delay: .72, ease }} />
        </div>

        <motion.p variants={rise} id="hero-description" className="mb-12 max-w-2xl text-center text-sm font-normal leading-relaxed tracking-wide text-gray-400 sm:text-base md:text-lg">
          <strong className="font-medium text-white">9 ans</strong> à transformer des formulations mathématiques et des architectures complexes en applications robustes, réactives et fluides.
        </motion.p>

        <motion.div variants={rise} id="hero-actions" className="mb-24 flex w-full flex-col items-center justify-center gap-4 px-4 sm:w-auto sm:flex-row">
          <motion.button whileHover={{ y: -4, scale: 1.02 }} whileTap={{ scale: .96 }} onClick={onNavigateToProjects} className="group relative flex w-full items-center justify-center overflow-hidden rounded-full bg-white px-8 py-4 text-xs font-semibold uppercase tracking-wider text-black shadow-[0_20px_40px_-5px_rgba(255,255,255,.15)] sm:w-auto">
            <span className="relative z-10">Découvrir mes projets</span><span className="hero-button-flare" />
          </motion.button>
          <motion.button whileHover={{ y: -4, borderColor: 'rgba(103,232,249,.35)' }} whileTap={{ scale: .96 }} onClick={onOpenContact} className="w-full rounded-full border border-white/10 bg-zinc-950/80 px-8 py-4 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-md sm:w-auto">Discutons de votre projet</motion.button>
        </motion.div>

        <motion.div variants={rise} id="stats-section-container" className="mt-10 w-full">
          <p className="mb-8 text-center text-[10px] font-mono uppercase tracking-widest text-gray-500">—— MES SISMOGRAPHES D'IMPACT ——</p>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-70px' }} variants={{ hidden: {}, visible: { transition: { staggerChildren: .09 } } }} className="grid w-full grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return <motion.div key={stat.id} variants={{ hidden: { opacity: 0, y: 44, rotateX: 16, scale: .94, filter: 'blur(10px)' }, visible: { opacity: 1, y: 0, rotateX: 0, scale: 1, filter: 'blur(0px)', transition: { duration: .8, ease } } }} whileHover={{ y: -7, borderColor: 'rgba(255,255,255,.2)' }} className="group relative overflow-hidden rounded-2xl border border-white/8 bg-zinc-900/40 p-5 backdrop-blur-md md:p-6">
                <div className={`absolute inset-0 z-0 bg-gradient-to-b ${stat.bgGlow} opacity-40 transition-opacity duration-500 group-hover:opacity-100`} />
                <div className="relative z-10 flex h-full flex-col justify-between"><div className="mb-4 flex items-center justify-between"><span className={`flex items-center gap-1.5 text-4xl font-black tracking-tight md:text-5xl ${stat.color}`}>{stat.value}{stat.id === 'years' && <span className="accent-dot" />}</span><Icon className={`h-5 w-5 ${stat.color} opacity-70 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6`} /></div><div><h3 className="mb-1 text-xs font-semibold uppercase tracking-wide text-white">{stat.label}</h3><p className="text-[11px] leading-snug text-gray-400">{stat.desc}</p></div></div>
              </motion.div>;
            })}
          </motion.div>
        </motion.div>

        <motion.button variants={rise} animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="mt-20 flex cursor-pointer flex-col items-center gap-2 opacity-40 transition-opacity hover:opacity-100" onClick={onNavigateToProjects}>
          <span className="text-[9px] font-mono uppercase tracking-widest text-gray-400">EXPLORER MES SPHÈRES</span><ArrowDown className="h-4.5 w-4.5 text-cyan-400" />
        </motion.button>
      </motion.div>
    </section>
  );
}
