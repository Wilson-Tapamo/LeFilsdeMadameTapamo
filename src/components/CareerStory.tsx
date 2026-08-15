import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'motion/react';
import { ArrowDown, ArrowUpRight, CalendarRange, CheckCircle2 } from 'lucide-react';
import type { TimelineEvent } from '../types';

interface CareerStoryProps {
  events: TimelineEvent[];
}

const ease = [0.16, 1, 0.3, 1] as const;

export default function CareerStory({ events }: CareerStoryProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 90, damping: 25, mass: .35 });
  const activeEvent = events[activeIndex];

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const nextIndex = Math.min(events.length - 1, Math.floor(latest * events.length));
    setActiveIndex((current) => current === nextIndex ? current : nextIndex);
  });

  const goToChapter = (index: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const sectionTop = section.getBoundingClientRect().top + window.scrollY;
    const travel = section.offsetHeight - window.innerHeight;
    window.scrollTo({ top: sectionTop + (index / Math.max(1, events.length - 1)) * travel, behavior: 'smooth' });
  };

  return (
    <>
      <section ref={sectionRef} className="career-story-desktop" style={{ height: `${events.length * 82}vh` }}>
        <div className="career-stage">
          <motion.div className="career-stage-progress" style={{ scaleX: smoothProgress }} />
          <header className="career-stage-header"><span><b>04</b> / TRAJECTOIRE</span><span>UNE ÉVOLUTION <b>SANS LIGNE DROITE.</b></span></header>

          <div className="career-stage-body">
            <AnimatePresence mode="wait">
              <motion.article key={`${activeEvent.year}-${activeIndex}`} className="career-chapter" initial={{ opacity: 0, y: 70, filter: 'blur(18px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -45, filter: 'blur(12px)' }} transition={{ duration: .72, ease }}>
                <div className="career-chapter-meta"><span>CHAPITRE {String(activeIndex + 1).padStart(2, '0')}</span><strong>{activeEvent.year}</strong><i /></div>
                <div className="career-chapter-title"><span>Étape {activeIndex + 1}</span><h2>{activeEvent.title}</h2></div>
                <div className="career-chapter-copy"><strong>{activeEvent.subtitle}</strong><p>{activeEvent.description}</p>
                  {activeEvent.details && <motion.div initial="hidden" animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: .08, delayChildren: .18 } } }} className="career-chapter-details">{activeEvent.details.map((detail) => <motion.span key={detail} variants={{ hidden: { opacity: 0, x: 18 }, visible: { opacity: 1, x: 0, transition: { duration: .5, ease } } }}><CheckCircle2 className="h-3.5 w-3.5" />{detail}</motion.span>)}</motion.div>}
                </div>
              </motion.article>
            </AnimatePresence>
            <AnimatePresence mode="wait"><motion.span key={activeEvent.year} initial={{ opacity: 0, x: 70 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -70 }} transition={{ duration: .8, ease }} className="career-ghost-year">{activeEvent.year}</motion.span></AnimatePresence>
          </div>

          <footer className="career-stage-footer">
            <span className="career-counter">{String(activeIndex + 1).padStart(2, '0')} / {String(events.length).padStart(2, '0')}</span>
            <nav aria-label="Navigation dans la trajectoire">{events.map((event, index) => <button key={`${event.year}-${index}`} onClick={() => goToChapter(index)} aria-label={`Voir ${event.title}`} className={index <= activeIndex ? 'is-complete' : ''}><span /><i>{event.year}</i></button>)}</nav>
            <span className="career-scroll-hint">Défiler pour avancer <ArrowDown className="h-3.5 w-3.5" /></span>
          </footer>
        </div>
      </section>

      <section className="career-story-mobile">
        <div className="mb-10"><p className="section-kicker">Trajectoire</p><h2>Neuf ans d’apprentissage<br/><span>et de livraisons.</span></h2></div>
        <div className="career-mobile-list">{events.map((event, index) => <motion.article key={`${event.year}-${index}`} initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: .7, ease }}><div className="career-mobile-top"><span>{String(index + 1).padStart(2, '0')}</span><strong>{event.year}</strong><CalendarRange className="h-4 w-4" /></div><h3>{event.title}</h3><b>{event.subtitle}</b><p>{event.description}</p>{event.details && <div>{event.details.map((detail) => <span key={detail}><ArrowUpRight className="h-3 w-3" />{detail}</span>)}</div>}</motion.article>)}</div>
      </section>
    </>
  );
}
