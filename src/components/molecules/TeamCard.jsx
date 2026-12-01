import Button from '../atoms/Button'

export default function TeamCard({
    image,
    role,
    name,
    title,
    quote,
    skills = [],
    socials = [],
}) {
    return (
        <div className="group flex flex-col justify-between h-full rounded-[1.5rem] p-6 md:p-7 border-[1.5px] border-on-surface/15 dark:border-white/15 hover:border-primary-container dark:hover:border-primary-container transition-all duration-300 shadow-sm hover:shadow-xl relative overflow-hidden bg-surface-container-lowest dark:bg-[#141024]">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-container/10 rounded-full blur-2xl pointer-events-none" />
            <div>
                <div className="w-full aspect-square rounded-[1rem] mb-6 overflow-hidden relative bg-surface-container dark:bg-black/40 border border-black/5 dark:border-white/10">
                    <img src={image} alt={name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <span className="absolute bottom-3 left-3 bg-surface-container-lowest/90 dark:bg-[#141024]/90 backdrop-blur-md px-3 py-1 rounded-full font-label-sm text-label-sm font-bold text-primary-container border border-primary-container/20">
                        {role}
                    </span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface dark:text-white font-extrabold mb-1">
                    {name}
                </h3>
                <p className="font-label-md text-label-md text-primary-container font-bold mb-4 uppercase tracking-wider">
                    {title}
                </p>
                <blockquote className="bg-surface dark:bg-[#1c1633] p-4 rounded-[0.75rem] border-l-[4px] border-primary-container mb-5">
                    <p className="font-body-sm text-body-sm text-on-surface dark:text-slate-200 italic leading-relaxed">
                        {quote}
                    </p>
                </blockquote>
                <div className="flex flex-wrap gap-1.5 mb-6">
                    {skills.map((skill, i) => (
                        <span
                            key={i}
                            className="font-label-sm text-label-sm bg-surface-container dark:bg-white/10 text-on-surface dark:text-slate-300 px-2.5 py-1 rounded-[0.5rem] font-semibold"
                        >
                            {skill}
                        </span>
                    ))}
                </div>
            </div>
            <div className="pt-4 border-t border-surface-variant dark:border-white/10 flex items-center justify-between">
                <span className="font-label-sm text-label-sm text-outline dark:text-slate-400 font-bold">
                    Hubungi
                </span>
                <div className="flex items-center gap-2">
                    {socials.map((s, i) => (
                        <Button
                            key={i}
                            asChild
                            variant="ghost"
                            size="sm"
                            className="w-8 h-8 rounded-full text-xs font-bold p-0 min-w-[auto]"
                        >
                            <a href={s.href} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-full h-full">
                                {s.label}
                            </a>
                        </Button>
                    ))}
                </div>
            </div>
        </div>
    )
}
