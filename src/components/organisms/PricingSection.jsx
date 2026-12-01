const partners = [
    { name: 'Mandiri Capital', tier: 'Banking Tier 1', color: 'primary-container', textColor: 'text-primary-container' },
    { name: 'Telkomsel', tier: 'Telco Leader', color: 'bg-rose-500/10 dark:bg-rose-500/20', textColor: 'text-rose-500' },
    { name: 'Gojek', tier: 'Super App', color: 'primary-container', textColor: 'text-primary-container' },
    { name: 'Tokopedia', tier: 'Marketplace', color: 'primary-container', textColor: 'text-primary-container' },
    { name: 'Bank BRI', tier: 'Banking Tier 1', color: 'bg-rose-500/10 dark:bg-rose-500/20', textColor: 'text-rose-500' },
    { name: 'Sequoia', tier: 'VC Partner', color: 'primary-container', textColor: 'text-primary-container' },
]

export default function PricingSection() {
    return (
        <section
            className="w-full bg-surface-container-low dark:bg-[#100d1c] py-20 lg:py-28 px-6 lg:px-12 flex flex-col items-center border-t dark:border-white/10 transition-colors duration-300"
            id="pricing"
        >
            <div className="max-w-6xl mx-auto flex flex-col items-center text-center w-full">
                <span className="font-label-md text-label-md text-primary-container uppercase tracking-widest font-extrabold mb-3">
                    MODEL KEMITRAAN & KOLABORASI
                </span>
                <h2 className="font-headline-lg text-headline-lg text-on-surface dark:text-white font-extrabold tracking-tight mb-12">
                    Bermitra dengan NOWA.IO
                </h2>
                <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-14 text-left">
                    <div className="lg:col-span-6 flex flex-col" />
                    <div className="lg:col-span-6 flex flex-col justify-between gap-6" />
                </div>
                <div className="w-full bg-surface-container-lowest dark:bg-[#141024] rounded-3xl p-6 md:p-8 border-[1.5px] border-on-surface/15 dark:border-white/15 shadow-sm text-left">
                    <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
                        <div className="flex items-center gap-5 whitespace-nowrap animate-[marquee_24s_linear_infinite] hover:[animation-play-state:paused] py-2">
                            {partners.map((p, i) => (
                                <div key={i} className="flex items-center gap-5">
                                    <div className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-surface dark:bg-[#1d1733] border border-on-surface/10 dark:border-white/10 shadow-sm">
                                        <span className={`w-8 h-8 rounded-xl bg-${p.color === 'primary-container' ? 'primary-container/10 dark:bg-primary-container/30' : p.color} text-${p.textColor === 'text-primary-container' ? 'primary-container dark:text-primary-container' : p.textColor} flex items-center justify-center font-extrabold text-xs`}>
                                            {p.name.charAt(0)}
                                        </span>
                                        <div>
                                            <span className="block font-headline-sm text-[14px] font-bold text-on-surface dark:text-white leading-tight">
                                                {p.name}
                                            </span>
                                            <span className="block font-label-sm text-[10px] text-outline dark:text-slate-400 font-medium">
                                                {p.tier}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                            {partners.map((p, i) => (
                                <div key={i + 100} className="flex items-center gap-5">
                                    <div className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-surface dark:bg-[#1d1733] border border-on-surface/10 dark:border-white/10 shadow-sm">
                                        <span className={`w-8 h-8 rounded-xl bg-${p.color === 'primary-container' ? 'primary-container/10 dark:bg-primary-container/30' : p.color} text-${p.textColor === 'text-primary-container' ? 'primary-container dark:text-primary-container' : p.textColor} flex items-center justify-center font-extrabold text-xs`}>
                                            {p.name.charAt(0)}
                                        </span>
                                        <div>
                                            <span className="block font-headline-sm text-[14px] font-bold text-on-surface dark:text-white leading-tight">
                                                {p.name}
                                            </span>
                                            <span className="block font-label-sm text-[10px] text-outline dark:text-slate-400 font-medium">
                                                {p.tier}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
