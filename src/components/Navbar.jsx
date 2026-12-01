import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Sun, Moon, Menu, X } from 'lucide-react'
import logoNowaDark from '../assets/logo-nowa-dark.png'
import logoNowaLight from '../assets/logo-nowa-light.png'

export default function Navbar({ isDark, setIsDark }) {
    const [scrolled, setScrolled] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false)
    const location = useLocation()

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 30)
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const navItemClass = (path) =>
        `px-4 py-2 rounded-full font-display font-medium text-[15px] transition-all cursor-pointer ${
            location.pathname === path
            ? 'bg-primary-container text-on-primary shadow-sm'
            : isDark ? 'text-white' : 'text-on-surface'
        }`

    const mobileItemClass = (path) =>
        `py-3.5 border-b font-display font-semibold text-lg ${isDark ? 'border-white/10' : 'border-outline/20'
        } ${location.pathname === path ? 'text-primary-container' : isDark ? 'text-on-surface' : 'text-on-surface'}`

    return (
        <>
            <motion.nav
                initial={{ y: -80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className={`fixed top-0 left-0 right-0 z-[1000] px-6 transition-all duration-400 ${scrolled
                        ? isDark
                        ? 'bg-[#0f0e17]/95 backdrop-blur-xl border-b border-white/10'
                        : 'bg-surface/95 backdrop-blur-xl border-b border-outline-variant/60'
                        : 'bg-transparent'
                    }`}
            >
                <div className="max-w-[1240px] mx-auto flex items-center justify-between h-[72px]">
                    <Link to="/" className="no-underline">
                        <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="flex items-center cursor-pointer">
                            <img
                                key={isDark ? 'logo-dark' : 'logo-light'}
                                src={isDark ? logoNowaDark : logoNowaLight}
                                alt="NOWA"
                                className="h-10 w-auto block select-none transition-opacity duration-300"
                            />
                        </motion.div>
                    </Link>

                    <div className="hidden md:flex gap-3 items-center">
                        <Link to="/" className="no-underline">
                            <motion.div whileHover={{ y: -1 }} className={navItemClass('/')}>Beranda</motion.div>
                        </Link>
                        <Link to="/layanan" className="no-underline">
                            <motion.div whileHover={{ y: -1 }} className={navItemClass('/layanan')}>Layanan</motion.div>
                        </Link>
                        <Link to="/portofolio" className="no-underline">
                            <motion.div whileHover={{ y: -1 }} className={navItemClass('/portofolio')}>Portofolio</motion.div>
                        </Link>
                        <Link to="/berita" className="no-underline">
                            <motion.div whileHover={{ y: -1 }} className={navItemClass('/berita')}>Berita</motion.div>
                        </Link>
                        <Link to="/kontak" className="no-underline">
                            <motion.div whileHover={{ y: -1 }} className={navItemClass('/kontak')}>Kontak</motion.div>
                        </Link>
                    </div>

                    <div className="flex gap-3 items-center">
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => setIsDark(!isDark)}
                            className={`w-10 h-10 rounded-full border flex items-center justify-center cursor-pointer transition-all ${isDark
                                ? 'border-white/10 bg-white/5 text-on-surface'
                                : 'border-outline/40 bg-surface-container-low text-on-surface'
                                }`}
                        >
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={isDark ? 'sun' : 'moon'}
                                    initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                                    exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    {isDark ? <Sun size={18} /> : <Moon size={18} />}
                                </motion.div>
                            </AnimatePresence>
                        </motion.button>

                        <Link to="/kontak" className="no-underline hidden md:block">
                            <motion.button
                                whileHover={{ scale: 1.04, boxShadow: '0 0 30px rgba(83,35,230,0.35)' }}
                                whileTap={{ scale: 0.97 }}
                                className="px-6 py-2.5 rounded-full border-none bg-gradient-to-r from-[#5323e6] to-[#6c47ff] text-on-primary font-display font-semibold text-sm cursor-pointer tracking-[0.01em] shadow-[0_8px_20px_rgba(83,35,230,0.35)]"
                            >
                                Mulai Proyek
                            </motion.button>
                        </Link>

                        <motion.button
                            whileTap={{ scale: 0.9 }}
                            onClick={() => setMobileOpen(!mobileOpen)}
                            className={`md:hidden w-10 h-10 rounded-full border bg-transparent cursor-pointer flex items-center justify-center transition-all ${isDark ? 'border-white/10 text-on-surface' : 'border-outline/40 text-on-surface'
                                }`}
                        >
                            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                        </motion.button>
                    </div>
                </div>
            </motion.nav>

            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className={`fixed top-[72px] left-0 right-0 z-[999] backdrop-blur-xl px-6 py-6 border-b ${isDark
                            ? 'bg-[#0f0e17]/97 border-white/10'
                            : 'bg-surface/97 border-outline-variant/60'
                            }`}
                    >
                        <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.00 }}>
                            <Link to="/" className="no-underline">
                                <div className={mobileItemClass('/')}>Beranda</div>
                            </Link>
                        </motion.div>
                        <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.05 }}>
                            <Link to="/layanan" className="no-underline">
                                <div className={mobileItemClass('/layanan')}>Layanan</div>
                            </Link>
                        </motion.div>
                        <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.10 }}>
                            <Link to="/portofolio" className="no-underline">
                                <div className={mobileItemClass('/portofolio')}>Portofolio</div>
                            </Link>
                        </motion.div>
                        <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.15 }}>
                            <Link to="/berita" className="no-underline">
                                <div className={mobileItemClass('/berita')}>Berita</div>
                            </Link>
                        </motion.div>
                        <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.20 }}>
                            <Link to="/kontak" className="no-underline">
                                <div className={mobileItemClass('/kontak')}>Kontak</div>
                            </Link>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}
