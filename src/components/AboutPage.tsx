import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { timelineEvents, passionsData } from '../data';
import { ArrowDownRight, Atom, Binary, Brain, Code2, Gamepad2, Orbit, Sparkles, X } from 'lucide-react';
import profileImg from '../../assets/wilson-portrait.webp';

const passionIcons = [Binary, Atom, Orbit, Gamepad2, Sparkles];

export default function AboutPage() {
  const [activePassion, setActivePassion] = useState<string | null>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const selected = passionsData.find((passion) => passion.id === activePassion);

  const movePortrait = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setTilt({ x: ((event.clientX - rect.left) / rect.width - .5) * 12, y: ((event.clientY - rect.top) / rect.height - .5) * -12 });
  };

  return (
    <section className="relative min-h-screen overflow-hidden px-4 pb-28 pt-32">
      <div className="about-orbit about-orbit-one" /><div className="about-orbit about-orbit-two" />
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-16 grid gap-8 lg:grid-cols-[.75fr_1.25fr] lg:items-end">
          <div><p className="section-kicker">L’ingénieur derrière l’interface</p><h1 className="text-5xl font-black leading-[.88] tracking-[-.06em] text-white sm:text-7xl lg:text-8xl">Humain.<br/><span className="about-outline">Curieux.</span><br/>Rigoureux.</h1></div>
          <p className="max-w-xl border-l border-cyan-300/30 pl-6 text-base leading-8 text-white/55">Je construis des produits numériques avec la précision d’un ingénieur et la sensibilité d’un designer. Les mathématiques donnent la structure. La physique donne le mouvement. L’écoute donne la valeur.</p>
        </div>

        <div className="mb-32 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          <motion.div onMouseMove={movePortrait} onMouseLeave={() => setTilt({ x: 0, y: 0 })} animate={{ rotateX: tilt.y, rotateY: tilt.x }} transition={{ type: 'spring', stiffness: 180, damping: 20 }} className="portrait-scene lg:col-span-7">
            <img src={profileImg} alt="Wilson Tapamo, ingénieur logiciel" className="portrait-photo" />
            <div className="portrait-grade" /><div className="portrait-scanline" />
            <div className="portrait-corner portrait-corner-tl" /><div className="portrait-corner portrait-corner-br" />
            <motion.div className="portrait-tag portrait-tag-role" animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity }}><Code2 className="h-4 w-4 text-cyan-300" /><span><small>RÔLE</small>Software engineer</span></motion.div>
            <motion.div className="portrait-tag portrait-tag-status" animate={{ y: [0, 7, 0] }} transition={{ duration: 4.7, repeat: Infinity }}><span className="status-light" /><span><small>STATUT</small>Disponible à distance</span></motion.div>
            <div className="portrait-coordinates">03°52′N · 11°31′E<br/>YAOUNDÉ, CAMEROUN</div>
            <div className="portrait-caption"><span>WILSON TAPAMO</span><span>PORTRAIT / 2026</span></div>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <motion.div whileHover={{ y: -5 }} className="about-statement sm:col-span-2 lg:col-span-1"><span className="about-card-label">Ma conviction</span><blockquote>« Une bonne application ne montre pas sa complexité. Elle donne à l’utilisateur un super-pouvoir. »</blockquote><ArrowDownRight className="absolute right-5 top-5 h-5 w-5 text-white/25" /></motion.div>
            <div className="about-stat"><strong>9+</strong><span>années à livrer<br/>du logiciel réel</span></div>
            <div className="about-stat"><strong>20+</strong><span>produits mis<br/>entre les mains d’utilisateurs</span></div>
            <div className="about-mini sm:col-span-2 lg:col-span-1"><Brain className="h-5 w-5 text-violet-300" /><p><strong>Mon avantage</strong><br/>Relier stratégie métier, architecture technique et émotion visuelle.</p></div>
          </div>
        </div>

        <section className="mb-32">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="section-kicker">Ce qui alimente mon travail</p><h2 className="text-4xl font-black tracking-[-.04em] text-white md:text-6xl">Mes obsessions créatives.</h2></div><p className="max-w-sm text-sm leading-6 text-white/45">Cliquez sur une constellation pour découvrir comment elle influence ma manière de construire.</p></div>
          <div className="passion-grid">{passionsData.map((passion, index) => { const Icon = passionIcons[index % passionIcons.length]; return <motion.button key={passion.id} whileHover={{ y: -8 }} onClick={() => setActivePassion(passion.id)} className="passion-tile"><span className="passion-symbol">{passion.symbol}</span><Icon className="h-5 w-5 text-cyan-300"/><strong>{passion.title}</strong><p>{passion.quote}</p><span className="passion-open">Explorer <ArrowDownRight className="h-3 w-3" /></span></motion.button>; })}</div>
        </section>

        <section>
          <div className="mb-14"><p className="section-kicker">Trajectoire</p><h2 className="text-4xl font-black tracking-[-.04em] text-white md:text-6xl">Neuf ans d’apprentissage<br/><span className="text-white/35">et de livraisons.</span></h2></div>
          <div className="career-line">{timelineEvents.map((event, index) => <motion.article key={`${event.year}-${index}`} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: .6 }} className="career-event"><div className="career-node" /><span className="career-year">{event.year}</span><div><h3>{event.title}</h3><strong>{event.subtitle}</strong><p>{event.description}</p>{event.details && <div className="career-details">{event.details.map(detail => <span key={detail}>{detail}</span>)}</div>}</div></motion.article>)}</div>
        </section>
      </div>

      <AnimatePresence>{selected && <motion.div className="passion-modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActivePassion(null)}><motion.div initial={{ scale: .92, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: .95, opacity: 0 }} className="passion-modal" onClick={e => e.stopPropagation()}><button onClick={() => setActivePassion(null)} aria-label="Fermer"><X className="h-4 w-4"/></button><span className="passion-modal-symbol">{selected.symbol}</span><p className="section-kicker">Passion / Influence</p><h3>{selected.title}</h3><blockquote>{selected.quote}</blockquote><p>{selected.details}</p></motion.div></motion.div>}</AnimatePresence>
    </section>
  );
}
