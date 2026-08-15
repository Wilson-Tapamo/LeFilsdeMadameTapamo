import React, { useState } from 'react';
import { motion, AnimatePresence, type Variants } from 'motion/react';
import { Activity, ArrowUpRight, BarChart3, Check, MapPin, MessageCircle, ScanLine, ShieldCheck } from 'lucide-react';

const products = [
  {
    id: 'nkap',
    name: 'Nkap',
    label: 'Commerce augmenté par IA',
    color: '#8b5cf6',
    result: '−80% de saisie manuelle',
  },
  {
    id: 'crce',
    name: 'CRCE Portal',
    label: 'Décision géospatiale',
    color: '#22d3ee',
    result: '15 000+ zones à 60 FPS',
  },
  {
    id: 'vacci',
    name: 'Vacci-Rappel',
    label: 'Prévention médicale intelligente',
    color: '#fb7185',
    result: 'Carnet analysé en 3 sec',
  },
] as const;

const revealEase = [0.16, 1, 0.3, 1] as const;
const showcaseSequence: Variants = { hidden: {}, visible: { transition: { staggerChildren: .12 } } };
const showcaseRise: Variants = {
  hidden: { opacity: 0, y: 42, filter: 'blur(12px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: .9, ease: revealEase } },
};

function DashboardScreen({ accent }: { accent: string }) {
  return (
    <div className="device-ui h-full">
      <div className="flex items-center justify-between border-b border-white/8 px-4 py-3">
        <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full" style={{ background: accent }} /><span className="text-[9px] font-bold">NKAP / PILOTAGE</span></div>
        <span className="text-[7px] text-emerald-300">● SYNCHRONISÉ</span>
      </div>
      <div className="grid grid-cols-3 gap-2 p-3">
        {['Chiffre d’affaires', 'Transactions', 'Trésorerie'].map((label, index) => (
          <div key={label} className="rounded-lg border border-white/8 bg-white/4 p-2">
            <span className="text-[6px] text-white/45">{label}</span>
            <strong className="mt-1 block text-[10px]">{['12.8M', '1 248', '+18.4%'][index]}</strong>
          </div>
        ))}
      </div>
      <div className="mx-3 mb-3 rounded-xl border border-white/8 bg-black/25 p-3">
        <div className="mb-3 flex items-center justify-between"><span className="text-[7px] text-white/55">ACTIVITÉ</span><BarChart3 className="h-3 w-3" style={{ color: accent }} /></div>
        <div className="flex h-20 items-end gap-2">
          {[34, 56, 44, 76, 62, 92, 72, 100, 84].map((h, i) => <span key={i} className="flex-1 rounded-t-sm opacity-75" style={{ height: `${h}%`, background: `linear-gradient(${accent}, ${accent}20)` }} />)}
        </div>
      </div>
    </div>
  );
}

function MapScreen() {
  return (
    <div className="device-ui relative h-full overflow-hidden bg-[#071615]">
      <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'linear-gradient(32deg, transparent 46%, #22d3ee 47%, transparent 49%), linear-gradient(118deg, transparent 45%, #8b5cf6 46%, transparent 48%)', backgroundSize: '56px 56px' }} />
      {[['22%', '36%'], ['64%', '24%'], ['46%', '66%'], ['78%', '72%']].map(([left, top], i) => <motion.span key={i} className="absolute h-3 w-3 rounded-full border border-cyan-300 bg-cyan-400/30" style={{ left, top }} animate={{ scale: [1, 1.8, 1], opacity: [1, .4, 1] }} transition={{ repeat: Infinity, duration: 2.4, delay: i * .35 }} />)}
      <div className="absolute left-3 top-3 rounded-lg border border-white/10 bg-black/55 px-3 py-2 backdrop-blur-md"><span className="text-[7px] text-cyan-300">CRCE / CENTRE</span><strong className="mt-1 block text-[10px]">Données territoriales</strong></div>
      <div className="absolute bottom-3 left-3 right-3 flex gap-2"><span className="rounded-md bg-cyan-400 px-2 py-1 text-[6px] font-bold text-black">CADASTRE</span><span className="rounded-md border border-white/10 bg-black/40 px-2 py-1 text-[6px]">ROUTES</span><span className="rounded-md border border-white/10 bg-black/40 px-2 py-1 text-[6px]">ÉQUIPEMENTS</span></div>
    </div>
  );
}

function HealthScreen() {
  return (
    <div className="device-ui flex h-full flex-col bg-[#100b12] p-3">
      <div className="mb-5 flex items-center justify-between"><ShieldCheck className="h-4 w-4 text-rose-300" /><span className="text-[7px] text-white/45">DOSSIER SÉCURISÉ</span></div>
      <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full border border-rose-300/20 bg-rose-400/5"><motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 7, ease: 'linear' }}><ScanLine className="h-8 w-8 text-rose-300" /></motion.div></div>
      <strong className="text-center text-[11px]">Carnet analysé</strong><span className="mt-1 text-center text-[7px] text-white/45">12 vaccins reconnus avec l’IA</span>
      <div className="mt-5 space-y-2">{['BCG', 'Poliomyélite', 'Fièvre jaune'].map((v, i) => <div key={v} className="flex items-center justify-between rounded-lg border border-white/8 bg-white/4 px-2 py-2"><span className="text-[7px]">{v}</span>{i < 2 ? <Check className="h-3 w-3 text-emerald-300" /> : <span className="text-[6px] text-amber-300">RAPPEL</span>}</div>)}</div>
    </div>
  );
}

export default function DeviceShowcase() {
  const [active, setActive] = useState<(typeof products)[number]['id']>('nkap');
  const current = products.find((item) => item.id === active)!;

  return (
    <section className="relative overflow-hidden border-y border-white/6 px-4 py-28">
      <div className="device-showcase-glow" style={{ '--device-accent': current.color } as React.CSSProperties} />
      <motion.div className="relative z-10 mx-auto max-w-6xl" variants={showcaseSequence} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-90px' }}>
        <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <motion.div variants={showcaseRise}>
            <p className="section-kicker">Du besoin au produit vivant</p>
            <h2 className="max-w-3xl text-4xl font-black leading-[.95] tracking-[-.05em] text-white sm:text-5xl md:text-7xl">Vos idées, dans les mains de vos clients.</h2>
          </motion.div>
          <motion.p variants={showcaseRise} className="max-w-sm text-sm leading-relaxed text-white/55">Je transforme des opérations complexes en expériences simples, rapides et désirables — sur mobile, tablette et ordinateur.</motion.p>
        </div>

        <motion.div variants={{ hidden: { opacity: 0, scale: .82, rotateX: 18, y: 70, filter: 'blur(18px)' }, visible: { opacity: 1, scale: 1, rotateX: 0, y: 0, filter: 'blur(0px)', transition: { duration: 1.15, ease: revealEase } } }} className="device-stage">
          <motion.div className="device-laptop" initial={{ opacity: 0, y: 55, scale: .9 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: .18, ease: revealEase }}>
            <div className="device-camera" />
            <AnimatePresence mode="wait"><motion.div key={active} initial={{ opacity: 0, scale: .98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: .35 }} className="h-full">{active === 'crce' ? <MapScreen /> : active === 'vacci' ? <HealthScreen /> : <DashboardScreen accent={current.color} />}</motion.div></AnimatePresence>
          </motion.div>
          <motion.div className="device-laptop-base" initial={{ opacity: 0, scaleX: .35 }} whileInView={{ opacity: 1, scaleX: 1 }} viewport={{ once: true }} transition={{ duration: .9, delay: .45, ease: revealEase }} />
          <motion.div className="device-tablet" initial={{ opacity: 0, x: -80, y: 45, rotate: -14 }} whileInView={{ opacity: 1, x: 0, y: 0, rotate: -5 }} viewport={{ once: true }} transition={{ duration: .9, delay: .52, ease: revealEase }}><motion.div className="h-full" animate={{ y: [0, -7, 0] }} transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}><MapScreen /></motion.div></motion.div>
          <motion.div className="device-phone" initial={{ opacity: 0, x: 70, y: 55, rotate: 13 }} whileInView={{ opacity: 1, x: 0, y: 0, rotate: 4 }} viewport={{ once: true }} transition={{ duration: .9, delay: .62, ease: revealEase }}><motion.div className="h-full" animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}><span className="device-phone-island" /><HealthScreen /></motion.div></motion.div>
          <motion.div className="device-message" initial={{ opacity: 0, x: 25, scale: .8 }} whileInView={{ opacity: 1, x: 0, scale: 1 }} viewport={{ once: true }} transition={{ duration: .65, delay: .88, ease: revealEase }}><MessageCircle className="h-4 w-4 text-violet-300" /><div><strong>Agent IA</strong><span>Vente enregistrée ✓</span></div></motion.div>
        </motion.div>

        <motion.div variants={{ hidden: {}, visible: { transition: { staggerChildren: .08 } } }} className="mt-14 grid gap-3 md:grid-cols-3">
          {products.map((product) => (
            <motion.button variants={{ hidden: { opacity: 0, y: 28, scale: .96 }, visible: { opacity: 1, y: 0, scale: 1, transition: { duration: .65, ease: revealEase } } }} key={product.id} onClick={() => setActive(product.id)} className={`product-switch ${active === product.id ? 'is-active' : ''}`} style={{ '--product-color': product.color } as React.CSSProperties}>
              <span className="product-index">0{products.indexOf(product) + 1}</span><span className="text-left"><strong>{product.name}</strong><small>{product.label}</small></span><span className="ml-auto hidden items-center gap-1 text-[10px] font-bold md:flex">{product.result}<ArrowUpRight className="h-3 w-3" /></span>
            </motion.button>
          ))}
        </motion.div>
        <motion.div variants={showcaseRise} className="mt-7 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[10px] font-mono uppercase tracking-[.18em] text-white/35"><span className="flex items-center gap-2"><Activity className="h-3 w-3 text-emerald-300" /> Performant</span><span className="flex items-center gap-2"><ShieldCheck className="h-3 w-3 text-cyan-300" /> Sécurisé</span><span className="flex items-center gap-2"><MapPin className="h-3 w-3 text-violet-300" /> Pensé au Cameroun, prêt pour le monde</span></motion.div>
      </motion.div>
    </section>
  );
}
