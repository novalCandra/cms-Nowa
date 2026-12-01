import TeamCard from '../molecules/TeamCard'
import { ConfigTeam } from '../../config/config.team'

export default function TeamSection() {
    return (
        <section
            className="w-full bg-surface dark:bg-[#0c0a14] py-20 lg:py-28 px-6 lg:px-12 transition-colors duration-300"
            id="tim"
        >
            <div className="max-w-6xl mx-auto flex flex-col items-center">
                <span className="font-label-md text-label-md text-primary-container uppercase tracking-widest font-extrabold mb-3">
                    LEADERSHIP & TALENTA
                </span>
                <h2 className="font-headline-lg text-headline-lg text-on-surface dark:text-white text-center font-extrabold mb-4 tracking-tight">
                    Founder & <span className="text-primary-container">Tim Inti.</span>
                </h2>
                <p className="font-body-lg text-body-lg text-secondary dark:text-slate-300 text-center max-w-2xl mb-16 leading-relaxed">
                    Kombinasi engineer sistem berdaya tinggi, desainer antarmuka kelas global, dan spesialis automasi AI yang siap mengeksekusi visi Anda.
                </p>
                <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-8">
                    {ConfigTeam.map((member, i) => (
                        <TeamCard key={i} {...member} />
                    ))}
                </div>
            </div>
        </section>
    )
}
