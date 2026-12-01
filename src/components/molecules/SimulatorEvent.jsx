export default function SimulatorEvent({
    initial,
    name,
    time,
    title,
    value,
    isNew = false,
}) {
    return (
        <div
            className={`flex items-center justify-between p-3.5 rounded-[1rem] bg-surface-container-low dark:bg-[#1d1733] transition-all duration-300 ${isNew ? 'opacity-0 -translate-y-2 animate-[fadeInUp_0.3s_ease-out_forwards]' : ''}`}
        >
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold text-sm">
                    {initial}
                </div>
                <div>
                    <div className="flex items-center gap-2">
                        <span className="font-body-sm text-body-sm text-on-surface dark:text-white font-bold">
                            {name}
                        </span>
                        <span className="font-label-sm text-label-sm text-outline dark:text-slate-400">
                            {time}
                        </span>
                    </div>
                    <p className="font-body-sm text-body-sm text-secondary dark:text-slate-300 truncate max-w-[210px] sm:max-w-xs">
                        {title}
                    </p>
                </div>
            </div>
            <div className="text-right">
                <span className="font-label-lg text-label-lg text-on-surface dark:text-white font-bold">
                    {value}
                </span>
            </div>
        </div>
    )
}
