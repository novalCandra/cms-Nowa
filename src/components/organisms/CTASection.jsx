import React from 'react'
import { motion } from 'framer-motion'
import Button from '../atoms/Button'
import Input from '../atoms/Input'

export default function CTASection({ onClaim }) {
    const [inputValue, setInputValue] = React.useState('')

    const handleClaim = () => {
        if (!inputValue.trim()) {
            alert('Silakan ketik nama Anda terlebih dahulu!')
            return
        }
        onClaim(inputValue.trim())
    }

    return (
        <section
            className="w-full bg-surface dark:bg-[#0c0a14] py-20 lg:py-28 px-6 lg:px-12 flex justify-center transition-colors duration-300"
            id="cta"
        >
            <div className="max-w-4xl w-full bg-primary-container text-on-primary rounded-[1.5rem] p-10 md:p-16 lg:p-20 text-center relative overflow-hidden shadow-2xl flex flex-col items-center">
                <div className="absolute -right-20 -top-20 w-48 h-48 sm:w-80 sm:h-80 rounded-full bg-white/10 blur-2xl pointer-events-none" />
                <div className="absolute -left-20 -bottom-20 w-48 h-48 sm:w-80 sm:h-80 rounded-full bg-black/10 blur-2xl pointer-events-none" />
                <span className="font-label-sm text-label-sm text-on-primary-container uppercase tracking-widest font-extrabold mb-4 z-10">
                    SIAP MULAI?
                </span>
                <motion.h2
                    className="font-display-xl text-display-xl text-on-primary font-extrabold leading-[1.08] tracking-tight mb-4 z-10 max-w-xl"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    Mulai sekarang, gratis.
                </motion.h2>
                <motion.p
                    className="font-body-lg text-body-lg text-on-tertiary-container max-w-md mx-auto mb-10 font-medium z-10"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                >
                    Klaim halaman kamu dan mulai terima dukungan hari ini juga.
                </motion.p>
                <motion.div
                    className="w-full max-w-md flex flex-col gap-3 z-10"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <div className="w-full bg-white/10 rounded-[1rem] p-2.5 backdrop-blur-md border border-white/30 flex flex-col sm:flex-row items-center justify-between text-left gap-2 sm:gap-3">
                        <div className="w-full sm:w-auto flex items-center pl-3 flex-1 min-w-0 gap-2 sm:gap-3 mb-2 sm:mb-0">
                            <span className="font-body-md text-body-md text-white/70 select-none font-semibold whitespace-nowrap">
                                nowa.io/
                            </span>
                            <Input
                                id="cta-input"
                                placeholder="namakamu"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                className="font-body-md text-body-md text-white font-bold placeholder:text-white/40 px-1 sm:px-2"
                            />
                        </div>
                        <Button
                            variant="secondary"
                            size="lg"
                            onClick={handleClaim}
                            className="w-full sm:w-auto font-bold shadow-md active:scale-95 bg-surface-container-lowest text-primary-container hover:bg-surface-bright"
                        >
                            BIKIN AKUN GRATIS
                        </Button>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
