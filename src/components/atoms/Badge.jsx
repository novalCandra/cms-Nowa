export default function Badge({
    children,
    className = '',
    variant = 'primary',
    size = 'md',
}) {
    const variants = {
        primary: 'bg-primary-container text-on-primary border border-primary-container/20',
        secondary: 'bg-surface-container text-on-surface dark:bg-[#1a1729] dark:text-white border border-outline/30 dark:border-white/10',
        outline: 'border-1.5 border-outline/50 dark:border-white/20 text-on-surface bg-transparent',
        success: 'bg-emerald-400/10 text-emerald-600 dark:text-emerald-400 border border-emerald-400/20 dark:border-emerald-400/30',
    }

    const sizes = {
        sm: 'px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider',
        md: 'px-3 py-1 text-[11px] font-bold uppercase tracking-wider',
        lg: 'px-4 py-1.5 text-[12px] font-bold uppercase tracking-wider',
    }

    return (
        <span
            className={`inline-flex items-center justify-center rounded-full border font-display transition-colors ${variants[variant]} ${sizes[size]} ${className}`}
        >
            {children}
        </span>
    )
}
