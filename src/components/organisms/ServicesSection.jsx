import React from 'react'
import { motion } from 'framer-motion'
import Button from '../atoms/Button'
import SimulatorEvent from '../molecules/SimulatorEvent'

const tabData = {
    web: {
        title: 'Web Engineering Cepat',
        desc: 'Terima hasil build langsung dari engineer ahli kami dengan arsitektur modern yang aman, scalable, dan langsung bisa go-to-market tanpa hambatan.',
        checks: [
            'Arsitektur Next.js & Tailwind super kencang (Lighthouse score 98+)',
            'Integrasi database real-time & payment gateway lokal (QRIS, VA, CC)',
            'Transparan di GitHub repo, CI/CD pipeline terkonfigurasi mulus',
        ],
        highlightTitle: 'Sarah • FinTech Dashboard',
        highlightBadge: 'Rp 50.000.000',
        highlightDesc: '"Keren banget sprintnya, arsitektur micro-frontend & payment gateway selesai dalam 12 hari kerja!"',
    },
    ai: {
        title: 'AI Agent & Workflow Automasi',
        desc: 'Kembangkan agen kecerdasan buatan mandiri yang mengotomasi operasional bisnis Anda 24 jam penuh tanpa lelah.',
        checks: [
            'Fine-tuning LLM model sesuai basis pengetahuan dan tone brand Anda',
            'Automasi scraping, sinkronisasi spreadsheet, dan bot Telegram/WhatsApp',
            'Latency inferensi sub-second dengan hosting private cloud',
        ],
        highlightTitle: 'Reza • AI Customer Bot',
        highlightBadge: 'Rp 32.000.000',
        highlightDesc: '"Response time chatbot turun ke 0.4 detik, 80% tiket support selesai otomatis!"',
    },
    design: {
        title: 'UI/UX & Design Systems',
        desc: 'Desain antarmuka produk digital dengan estetika modern, micro-interactions yang adiktif, dan konversi maksimal.',
        checks: [
            'Komponen Figma berbasis atomic design siap serah-terima ke tim developer',
            'Interaksi mikro prototipe interaktif dengan motion berkelas tinggi',
            'Audit UX berbasis metrik konversi dan riset persona pengguna',
        ],
        highlightTitle: 'Jessica • Mobile App UI',
        highlightBadge: 'Rp 22.500.000',
        highlightDesc: '"User retention kami naik 45% setelah visual refresh dan revamp checkout flow!"',
    },
}

const sampleEvents = [
    { name: 'Dimas', title: 'API Gateway Deploy', time: '1 dtk lalu', val: 'Rp 12.000.000', initial: 'D' },
    { name: 'Clara', title: 'Brand Identity & Guidelines', time: 'Baru saja', val: 'Rp 18.000.000', initial: 'C' },
    { name: 'Andi', title: 'E-Commerce Checkout Revamp', time: '3 dtk lalu', val: 'Rp 27.500.000', initial: 'A' },
]

const tabs = [
    { id: 'web', label: 'Web Apps', icon: '🌐' },
    { id: 'ai', label: 'AI & Automation', icon: '⚡' },
    { id: 'design', label: 'Creative & UI/UX', icon: '🎨' },
]

export default function ServicesSection() {
    const [activeTab, setActiveTab] = React.useState('web')
    const [highlight, setHighlight] = React.useState(tabData.web)
    const [counter, setCounter] = React.useState('Rp 450.000.000+')
    const [events, setEvents] = React.useState(sampleEvents.slice())
    const [scale, setScale] = React.useState(1)

    const switchTab = (type) => {
        setActiveTab(type)
        setHighlight(tabData[type])
    }

    const simulateNewEvent = () => {
        const idx = Math.floor(Math.random() * sampleEvents.length)
        const evt = sampleEvents[idx]
        const newEvents = [evt, ...events.slice(0, 2)]
        setEvents(newEvents)
        setCounter(`Rp ${(Math.floor(Math.random() * 900) + 100).toLocaleString('id-ID')}.000.000+`)
        setScale(1.05)
        setTimeout(() => setScale(1), 200)
    }

    const checkItems = highlight.checks.map((c, i) => (
        <motion.li
            key={i}
            className="flex items-start gap-3.5"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
        >
            <span className="w-6 h-6 rounded-full bg-primary-container text-on-primary flex items-center justify-center shrink-0 mt-0.5">
                <span className="material-symbols-outlined text-[16px] font-bold">check</span>
            </span>
            <span className="font-body-md text-body-md text-on-surface dark:text-slate-200 font-medium">
                {c}
            </span>
        </motion.li>
    ))

    return (
        <section
            className="w-full bg-surface dark:bg-[#0c0a14] py-20 lg:py-28 px-6 lg:px-12 transition-colors duration-300"
            id="simulasi"
        >
            <div className="max-w-6xl mx-auto flex flex-col items-center">
                <span className="font-label-md text-label-md text-primary-container uppercase tracking-widest font-extrabold mb-3">
                    LAYANAN
                </span>
                <h2 className="font-headline-lg text-headline-lg text-on-surface dark:text-white text-center font-extrabold max-w-2xl leading-tight">
                    Banyak cara buat wujudkan <span className="text-primary-container">produk impian.</span>
                </h2>
                <div className="mt-8 mb-16 flex flex-wrap items-center justify-center gap-2 p-1.5 bg-surface-container dark:bg-[#1a1729] rounded-full border border-surface-container-high/60 dark:border-white/10">
                    {tabs.map((t) => (
                        <Button
                            key={t.id}
                            asChild
                            variant={activeTab === t.id ? 'primary' : 'ghost'}
                            size="md"
                            onClick={() => switchTab(t.id)}
                            className="flex items-center gap-2"
                        >
                            <span>{t.icon}</span>
                            {t.label}
                        </Button>
                    ))}
                </div>
                <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 items-start md:items-center">
                    <div className="md:col-span-6 w-full">
                        <div className="bg-surface-container-lowest dark:bg-[#141024] rounded-[1.5rem] p-6 md:p-8 border-[1.5px] border-on-surface/15 dark:border-white/15 shadow-simulator relative transition-all duration-300">
                            <div className="flex items-center justify-between pb-6 mb-6 border-b border-surface-variant/70 dark:border-white/10">
                                <div className="flex items-center gap-2">
                                    <span className="relative flex h-3 w-3">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                                        <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
                                    </span>
                                    <span className="font-label-sm text-label-sm text-on-surface dark:text-white font-extrabold uppercase tracking-wide">
                                        LIVE ACTIVITY
                                    </span>
                                </div>
                                <Button
                                    variant="secondary"
                                    size="sm"
                                    onClick={simulateNewEvent}
                                    className="border border-primary-container/20 dark:border-white/10"
                                >
                                    + SIMULASI PROYEK
                                </Button>
                            </div>
                            <div
                                className={`bg-surface-bright dark:bg-[#1c182e] rounded-[1rem] p-5 mb-6 border-[2px] border-primary-container shadow-sm transition-all duration-300 transform ${scale !== 1 ? `scale-[${scale}]` : ''}`}
                                id="sim-highlight-box"
                            >
                                <div className="flex items-center justify-between mb-2">
                                    <h4 className="font-headline-sm text-headline-sm text-primary-container font-extrabold" id="sim-title">
                                        {highlight.highlightTitle}
                                    </h4>
                                    <span
                                        className="font-label-md text-label-md text-on-primary-fixed dark:text-purple-200 bg-primary-fixed dark:bg-primary-container/60 px-2.5 py-0.5 rounded-full font-bold"
                                        id="sim-badge"
                                    >
                                        {highlight.highlightBadge}
                                    </span>
                                </div>
                                <p className="font-body-md text-body-md text-on-surface dark:text-slate-200 font-medium leading-snug" id="sim-desc">
                                    {highlight.highlightDesc}
                                </p>
                            </div>
                            <div className="mb-3">
                                <span className="font-label-sm text-label-sm text-outline dark:text-slate-400 uppercase tracking-wider font-extrabold">
                                    AKTIVITAS TERBARU
                                </span>
                            </div>
                            <div className="space-y-3 mb-6" id="sim-feed">
                                {events.map((evt, i) => (
                                    <SimulatorEvent
                                        key={i}
                                        initial={evt.initial}
                                        name={evt.name}
                                        time={evt.time}
                                        title={evt.title}
                                        value={evt.val}
                                        isNew={i === 0}
                                    />
                                ))}
                            </div>
                            <div className="bg-[#13111c] dark:bg-[#07050e] text-inverse-on-surface rounded-[1rem] p-4 flex items-center justify-between border dark:border-white/10">
                                <span className="font-label-sm text-label-sm tracking-wider uppercase text-outline-variant font-bold">
                                    TOTAL VALUE DIHASILKAN
                                </span>
                                <span
                                    className="font-headline-sm text-headline-sm text-primary-fixed-dim font-extrabold tracking-tight"
                                    id="sim-counter"
                                >
                                    {counter}
                                </span>
                            </div>
                        </div>
                    </div>
                    <div className="md:col-span-6 w-full flex flex-col items-start pl-0 md:pl-6">
                        <div className="transition-all duration-300" id="service-content-wrapper">
                            <h3 className="font-headline-lg text-headline-lg text-on-surface dark:text-white font-extrabold mb-4 tracking-tight" id="service-title">
                                {highlight.title}
                            </h3>
                            <p className="font-body-lg text-body-lg text-secondary dark:text-slate-300 mb-8 leading-relaxed" id="service-desc">
                                {highlight.desc}
                            </p>
                            <ul className="space-y-4 mb-10 w-full" id="service-checklist">
                                {checkItems}
                            </ul>
                            <Button
                                variant="primary"
                                size="lg"
                                className="inline-flex items-center gap-2 shadow-[0_8px_20px_rgba(108,71,255,0.35)] active:scale-95 group"
                                asChild
                            >
                                <a href="#pricing" className="flex items-center gap-2 w-full h-full justify-center">
                                    MULAI BANGUN PROYEK
                                    <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
                                </a>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
