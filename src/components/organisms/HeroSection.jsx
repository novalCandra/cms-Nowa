import React from 'react'
import { motion } from 'framer-motion'
import Button from '../atoms/Button'
import Input from '../atoms/Input'

const squigglePath = 'M4 12C60 4 170 3.5 316 13C250 8 135 7 4 14'

export default function HeroSection({ onClaim }) {
    const [inputValue, setInputValue] = React.useState('')

    const handleClaim = () => {
        if (!inputValue.trim()) {
            alert('Silakan ketik nama proyek atau brand Anda terlebih dahulu!')
            return
        }
        onClaim(inputValue.trim())
    }

    return (
        <section
            className="w-full bg-surface-container-lowest dark:bg-[#0f0e17] py-20 lg:py-28 relative overflow-hidden flex flex-col items-center justify-center text-center px-6 transition-colors duration-300"
        >
            <div className="absolute -top-24 sm:-top-32 left-1/2 -translate-x-1/2 w-[480px] sm:w-[720px] h-[240px] sm:h-[380px] bg-primary-container/10 dark:bg-primary-container/20 rounded-full blur-[100px] pointer-events-none" />
            <div className="max-w-4xl mx-auto z-10 flex flex-col items-center">
                <motion.h1
                    className="font-display-xl text-primary-container tracking-tight leading-[1.08] mb-1"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    Solusi digital
                </motion.h1>
                <div className="relative inline-block mb-6">
                    <motion.span
                        className="font-display-xl text-on-surface dark:text-white tracking-tight leading-[1.08]"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                    >
                        berharga.
                    </motion.span>
                    <svg
                        className="absolute -bottom-3 left-0 w-full h-4 text-primary-container pointer-events-none"
                        fill="none"
                        preserveAspectRatio="none"
                        viewBox="0 0 320 18"
                    >
                        <path
                            d={squigglePath}
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeWidth="4.5"
                        />
                    </svg>
                </div>
                <motion.p
                    className="font-body-lg text-secondary dark:text-slate-300 max-w-2xl mt-4 mb-10 leading-relaxed font-medium"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    Bikin website performa tinggi, AI agent cerdas, hingga desain interaktif kelas dunia — langsung siap scale-up ke jutaan pengguna. Dibikin di Indonesia.
                </motion.p>
                <motion.div
                    className="w-full max-w-xl flex flex-col items-center gap-3"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <span className="font-label-sm text-outline dark:text-slate-400 uppercase tracking-widest font-bold">
                        KLAIM NAMA PROYEK KAMU
                    </span>
                    <div className="w-full bg-surface dark:bg-[#171328] rounded-[1.5rem] p-2.5 shadow-sm transition-all duration-300 focus-within:shadow-md focus-within:border-primary-container border-[1.5px] border-on-surface/15 dark:border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3">
                        <div className="w-full sm:w-auto flex items-center pl-3 flex-1 min-w-0 gap-2 sm:gap-3 mb-2 sm:mb-0">
                            <span className="font-body-md text-outline dark:text-slate-400 select-none font-semibold whitespace-nowrap">
                                nowa.io/
                            </span>
                            <Input
                                id="hero-input"
                                placeholder="nama-brandmu"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                className="font-body-md text-body-md text-on-surface dark:text-white font-bold placeholder:text-outline-variant/80 dark:placeholder:white/30 px-1 sm:px-2"
                            />
                        </div>
                        <Button
                            variant="primary"
                            size="lg"
                            onClick={handleClaim}
                            className="w-full sm:w-auto shadow-[0_8px_20px_rgba(108,71,255,0.35)]"
                        >
                            KONSULTASI GRATIS
                        </Button>
                    </div>
                    <motion.p
                        className="font-body-sm text-secondary dark:text-slate-400 mt-1"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                    >
                        Sudah punya brief proyek?{' '}
                        <a
                            className="text-primary-container font-bold hover:underline ml-1"
                            href="#simulasi"
                        >
                            Mulai Diskusi
                        </a>
                    </motion.p>
                </motion.div>
            </div>
        </section>
    )
}
