import { motion } from 'framer-motion'

export default function Button({
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    disabled = false,
    onClick,
    type = 'button',
    asChild = false,
    fullWidth = false,
}) {
    const Comp = asChild ? motion.span : motion.button

    const base = `rounded-full flex items-center justify-center gap-2 transition-all duration-200 whitespace-nowrap disabled:opacity-50 disabled:pointer-events-none font-display ${fullWidth ? 'w-full' : ''} ${className}`

    const variants = {
        primary: 'bg-primary-container text-on-primary font-semibold shadow-[0_8px_20px_rgba(108,71,255,0.35)] hover:translate-y-[-1px] active:scale-95',
        secondary: 'bg-transparent border-1.5 border-on-surface text-on-surface hover:bg-surface-container-low dark:hover:bg-[#1a1729] hover:text-primary-container',
        outline: 'border-1.5 border-outline/50 dark:border-white/20 text-on-surface hover:bg-surface-container-low dark:hover:bg-[#1a1729]',
        ghost: 'text-on-surface/70 hover:text-on-surface hover:bg-surface-container-low/50 dark:hover:bg-white/5',
        cta: 'bg-surface-container-lowest text-on-surface font-bold hover:bg-surface-container-low dark:text-white dark:bg-[#13111c] dark:hover:bg-[#1a1729]',
    }

    const sizes = {
        sm: 'px-4 py-2 text-label-sm font-label-sm',
        md: 'px-6 py-3 text-label-md font-label-md',
        lg: 'px-[28px] py-[14px] text-label-lg font-label-lg',
    }

    return (
        <Comp
            asChild={asChild}
            type={type}
            disabled={disabled}
            onClick={onClick}
            whileHover={disabled ? undefined : { y: -1 }}
            whileTap={disabled ? undefined : { scale: 0.96 }}
            className={`${base} ${variants[variant]} ${sizes[size]}`}
        >
            {children}
        </Comp>
    )
}
