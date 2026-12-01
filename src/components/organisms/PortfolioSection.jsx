import ProjectCard from '../molecules/ProjectCard'

const projects = [
    {
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDtg9o0lNnyeRUNYofc8Zmyl40q3GsG4p_7bNFJtjr8s1jzuGTolQT2NGedKisez2NbINB4lVjA9pcPF8RgI5TJZxwzW-ESluHZTSIvECJ60MUMN2ri9NlJKgv9QOwOqVdWFkB36oUIw63Hs16k03ED09QIjzf_hc-jd6M_3QRgZcLLvhubY4Qd5BelH2Om1diiJfMWs2TRVC63NqwMcoXvtI0YMRMhLVVp5khBYd1T',
        category: 'FinTech',
        growth: '+240% Growth',
        title: 'Aura Pay Analytics',
        description: 'Platform dashboard perbankan terbuka dengan pipeline pemrosesan data real-time dan otentikasi multi-tenant.',
        stack: 'Next.js • Supabase • Tailwind',
        href: '#',
    },
    {
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA85ez27h3u_2SsLzJloQxP-6ZmsyqNgG7L8jdKn-kRb7oEUtB06WEnkxwHgd9Y8zzGMa4lLCoTa1Uwzm8PPI5x3BEUf4n2Wv7DXea8WbwSWTf04pS98XU5tZE7MRhTee4dryK_p7yYCmK-rYYyDa283DdzyycSM1OBhBZN9FmybCb4FcbIZ1boybgIiGqAq5igSAVp4VOWGBi0yUAiTxmpTZSpMkfCpHianCOgVn09',
        category: 'AI Agent',
        growth: '10x Lebih Cepat',
        title: 'Synapse Content Engine',
        description: 'Sistem orkestrasi konten bertenaga LLM untuk tim pemasaran global dengan integrasi CMS otomatis.',
        stack: 'Python • FastAPI • Claude 3.5',
        href: '#',
    },
    {
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCeMdTS1Y40VNyOXQYoJ_z_Qa0JsZrCg-8YnOr-oFs_bFYNsoqYKmrkdYLnAvOacf0zqbh9QaQZ_163VTYEcgPPl-ATn7BNCp1W_pQB5qbgOAXtZ5A89x-B74W7LourL_E2MSZ725VKskpp-BNVekTaFmrV7qq36cffgLM77M2Nwd6FuHwUYa3LXUUc57wC2A33kqvftqez35PflSb6JKpsL8V4OxkmRBy4SCfvDoGw',
        category: 'Platform',
        growth: '50k+ Aktif User',
        title: 'Kolektif Streaming Hub',
        description: 'Ekosistem monetisasi live stream kreator digital Indonesia dengan integrasi overlay OBS latensi rendah.',
        stack: 'Vue 3 • WebSockets • Go',
        href: '#',
    },
]

export default function PortfolioSection() {
    return (
        <section
            className="w-full bg-surface-container-lowest dark:bg-[#100d1c] py-20 lg:py-28 px-6 lg:px-12 border-t border-b border-surface-container-high/40 dark:border-white/10 transition-colors duration-300"
            id="portfolio"
        >
            <div className="max-w-6xl mx-auto flex flex-col items-center">
                <span className="font-label-md text-label-md text-primary-container uppercase tracking-widest font-extrabold mb-3">
                    PORTFOLIO
                </span>
                <h2 className="font-headline-lg text-headline-lg text-on-surface dark:text-white text-center font-extrabold mb-14 tracking-tight">
                    Karya nyata berstandar <span className="text-primary-container">internasional.</span>
                </h2>
                <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-8">
                    {projects.map((p, i) => (
                        <ProjectCard key={i} {...p} />
                    ))}
                </div>
            </div>
        </section>
    )
}
