export default function SkillPill({
    children,
    className = '',
}) {
    return (
        <span
            className={`font-label-sm text-label-sm bg-surface-container dark:bg-white/10 text-on-surface dark:text-slate-300 px-2.5 py-1 rounded-lg font-semibold ${className}`}
        >
            {children}
        </span>
    )
}
