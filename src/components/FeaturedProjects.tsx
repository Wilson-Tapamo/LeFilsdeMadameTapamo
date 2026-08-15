import React from 'react';
import { motion } from 'motion/react';
import { projectsData } from '../data';
import { ArrowRight, ArrowUpRight, Target } from 'lucide-react';

interface FeaturedProjectsProps { onNavigateToProjects: () => void; }

const themes = [
  { accent: '#22d3ee', wash: 'from-cyan-400/20 via-blue-500/5 to-transparent', mode: 'map' },
  { accent: '#a78bfa', wash: 'from-violet-400/20 via-fuchsia-500/5 to-transparent', mode: 'space' },
  { accent: '#34d399', wash: 'from-emerald-400/20 via-cyan-500/5 to-transparent', mode: 'finance' },
] as const;

function ProjectArtwork({ mode, accent, title }: { mode: string; accent: string; title: string }) {
  return (
    <div className={`project-art project-art-${mode}`}>
      <div className="project-art-top"><span /><span /><span /><strong>{title}</strong></div>
      {mode === 'map' && <><div className="art-map-grid" />{[18, 43, 68, 82].map((left, i) => <motion.i key={left} style={{ left: `${left}%`, top: `${30 + (i % 2) * 34}%`, borderColor: accent }} animate={{ scale: [1, 1.7, 1], opacity: [.9, .3, .9] }} transition={{ repeat: Infinity, duration: 2.6, delay: i * .3 }} />)}</>}
      {mode === 'space' && <><div className="art-room"><span className="art-sofa" /><span className="art-lamp" /><span className="art-table" /></div><div className="art-swatch"><b /><b /><b /></div></>}
      {mode === 'finance' && <><div className="art-finance"><small>Trésorerie disponible</small><strong>12 840 500 F</strong><div className="art-bars">{[30, 54, 46, 78, 64, 94, 74].map((h, i) => <span key={i} style={{ height: `${h}%`, background: accent }} />)}</div></div></>}
      <div className="project-art-shine" />
    </div>
  );
}

export default function FeaturedProjects({ onNavigateToProjects }: FeaturedProjectsProps) {
  const featured = projectsData.filter((p) => p.type === 'featured').slice(0, 3);
  return (
    <section className="relative overflow-hidden border-t border-white/5 bg-black/20 px-4 py-28">
      <div className="mx-auto w-full max-w-6xl">
        <div className="mb-16 grid gap-7 md:grid-cols-[1fr_auto] md:items-end">
          <div><p className="section-kicker">Études de cas sélectionnées</p><h2 className="text-4xl font-black tracking-[-.045em] text-white md:text-6xl">Le code est invisible.<br/><span className="text-white/35">L’impact, lui, se voit.</span></h2></div>
          <button onClick={onNavigateToProjects} className="group flex items-center gap-3 text-xs font-bold uppercase tracking-[.14em] text-white/60 transition-colors hover:text-white">Explorer tous les projets <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/5 transition-transform group-hover:rotate-45"><ArrowUpRight className="h-4 w-4" /></span></button>
        </div>

        <div className="space-y-8">
          {featured.map((project, index) => {
            const theme = themes[index];
            return <motion.a key={project.id} href={project.demoUrl} target="_blank" rel="noreferrer" initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: .75, ease: [.16, 1, .3, 1] }} className="case-study group" style={{ '--case-accent': theme.accent } as React.CSSProperties}>
              <div className={`absolute inset-0 bg-gradient-to-br ${theme.wash} opacity-50 transition-opacity duration-700 group-hover:opacity-100`} />
              <div className="relative z-10 grid items-center gap-8 p-5 md:grid-cols-[.9fr_1.1fr] md:p-8 lg:gap-14">
                <div className={index % 2 ? 'md:order-2' : ''}>
                  <div className="mb-8 flex items-center gap-3"><span className="case-number">0{index + 1}</span><span className="text-[10px] font-mono uppercase tracking-[.18em]" style={{ color: theme.accent }}>{project.category}</span></div>
                  <h3 className="mb-3 text-3xl font-black tracking-[-.04em] text-white md:text-5xl">{project.title}</h3>
                  <p className="mb-4 text-sm font-semibold text-white/75">{project.subtitle}</p><p className="max-w-lg text-sm leading-7 text-white/45">{project.description}</p>
                  <div className="mt-7 flex flex-wrap gap-2">{project.technologies.slice(0, 4).map(t => <span key={t} className="rounded-full border border-white/8 bg-black/20 px-3 py-1.5 text-[9px] font-mono text-white/50">{t}</span>)}</div>
                  {project.metrics?.[0] && <div className="mt-8 flex items-center gap-3 border-t border-white/8 pt-5"><Target className="h-4 w-4" style={{ color: theme.accent }} /><span className="text-xs font-bold text-white/80">{project.metrics[0]}</span><ArrowRight className="ml-auto h-4 w-4 text-white/30 transition-transform group-hover:translate-x-2" /></div>}
                </div>
                <div className={index % 2 ? 'md:order-1' : ''}><ProjectArtwork mode={theme.mode} accent={theme.accent} title={project.title} /></div>
              </div>
            </motion.a>;
          })}
        </div>
      </div>
    </section>
  );
}
