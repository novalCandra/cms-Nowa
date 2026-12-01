import { Link } from 'react-router-dom'

export default function Footer({ isDark }) {
    const linkClass = `text-sm no-underline transition-colors duration-200 ${isDark ? 'text-outline-variant hover:text-surface-bright' : 'text-outline hover:text-on-surface'}`

    return (
        <footer className={`border-t pt-20 pb-8 px-6 ${isDark ? 'bg-[#13111c] border-white/10 text-inverse-on-surface' : 'bg-surface-container-lowest border-outline-variant/60 text-on-surface'}`}>
            <div className="max-w-[1240px] mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pb-16">
                    <div className="col-span-2 space-y-4">
                        <div className="flex items-center gap-2">
                            <span className={`font-display font-headline-sm ${isDark ? "text-surface-bright" : "text-black"} tracking-tight`}>
                                NOWA<span className="text-primary-container">.IO</span>
                            </span>
                        </div>
                        <p className="font-body-sm text-body-sm text-outline-variant dark:text-slate-400 max-w-sm">
                            Creative tech agency & digital studio crafting high-converting platforms, interactive web experiences, and scalable web apps.
                        </p>
                        <div className="flex items-center gap-3 pt-2">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-high/10 text-primary-container font-label-sm text-label-sm border border-primary-container/20">
                                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span> Tersedia untuk Q2/Q3 Proyek
                            </span>
                        </div>
                    </div>
                    <div>
                        <h4 className="font-label-lg text-label-lg text-surface-bright mb-4">Layanan</h4>
                        <ul className="space-y-2.5">
                            <li><Link to="/layanan" className={linkClass}>Web Engineering</Link></li>
                            <li><Link to="/layanan" className={linkClass}>UI/UX & Design Systems</Link></li>
                            <li><Link to="/layanan" className={linkClass}>Creative Development</Link></li>
                            <li><Link to="/layanan" className={linkClass}>Mobile Applications</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-label-lg text-label-lg text-surface-bright mb-4">Perusahaan</h4>
                        <ul className="space-y-2.5">
                            <li><Link to="/" className={linkClass}>Beranda</Link></li>
                            <li><Link to="/portofolio" className={linkClass}>Portofolio</Link></li>
                            <li><Link to="/berita" className={linkClass}>Berita</Link></li>
                            <li><Link to="/kontak" className={linkClass}>Kontak</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-label-lg text-label-lg text-surface-bright mb-4">Kontak</h4>
                        <ul className="space-y-2.5">
                            <li><a href="mailto:freeenowadev@gmail.com" className={linkClass}>freeenowadev@gmail.com</a></li>
                            <li><span className={linkClass}>Pasuruan, Indonesia</span></li>
                            <li><a href="tel:+622112345678" className={linkClass}>+62 21 1234 5678</a></li>
                        </ul>
                    </div>
                </div>
                <div className={`border-t pt-6 flex justify-between items-center flex-wrap gap-3 ${isDark ? 'border-white/10' : 'border-outline-variant/60'}`}>
                    <span className={`text-[13px] ${isDark ? 'text-outline-variant' : 'text-outline'}`}>© 2026 NOWA. All rights reserved.</span>
                    <span className={`text-[13px] ${isDark ? 'text-outline-variant' : 'text-outline'}`}>Crafted with ♥ in Pasuruan</span>
                </div>
            </div>
        </footer>
    )
}
