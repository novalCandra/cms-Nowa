import { ExternalLink } from 'lucide-react'
import Button from '../atoms/Button'
import Badge from '../atoms/Badge'

export default function ProjectCard({
    image,
    category,
    growth,
    title,
    description,
    stack,
    href,
}) {
    return (
        <div className="group flex flex-col justify-between h-full rounded-[1.5rem] p-6 border-[1.5px] border-on-surface/15 dark:border-white/15 hover:border-primary-container dark:hover:border-primary-container transition-all duration-300 hover:shadow-lg bg-surface dark:bg-[#13111c]">
            <div>
                <div className="w-full h-48 rounded-[1rem] mb-6 overflow-hidden relative bg-surface-container dark:bg-black/30">
                    <img
                        src={image}
                        alt={title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                            e.currentTarget.style.display = 'none'
                            e.currentTarget.parentElement.style.background =
                                'linear-gradient(135deg, rgba(83,35,230,0.2), rgba(108,71,255,0.2))'
                        }}
                    />
                    <span className="absolute top-3 left-3 bg-surface-container-lowest/90 dark:bg-[#100d1c]/90 backdrop-blur-md px-3 py-1 rounded-full font-label-sm text-label-sm font-bold text-on-surface dark:text-white">
                        {category}
                    </span>
                </div>
                {growth && (
                    <div className="flex items-center gap-2 mb-2">
                        <Badge variant="primary" size="sm" className="bg-primary-fixed dark:bg-primary-container/40">
                            {growth}
                        </Badge>
                    </div>
                )}
                <h4 className="font-headline-sm text-headline-sm text-on-surface dark:text-white font-extrabold mb-2">
                    {title}
                </h4>
                <p className="font-body-sm text-body-sm text-secondary dark:text-slate-300 mb-6 leading-relaxed">
                    {description}
                </p>
            </div>
            <div className="pt-4 border-t border-surface-variant dark:border-white/10 flex items-center justify-between">
                <span className="font-label-sm text-label-sm text-outline dark:text-slate-400 font-bold">
                    {stack}
                </span>
                <Button asChild variant="ghost" size="sm" className="w-8 h-8 rounded-full p-0 min-w-[auto]">
                    <a href={href} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-full h-full">
                        <ExternalLink size={14} className="text-on-surface dark:text-white" />
                    </a>
                </Button>
            </div>
        </div>
    )
}
