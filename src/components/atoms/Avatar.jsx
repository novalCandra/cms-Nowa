export default function Avatar({
    src,
    alt,
    size = 'md',
    className = '',
}) {
    const sizes = {
        sm: 'w-8 h-8 text-[10px]',
        md: 'w-10 h-10 text-[12px]',
        lg: 'w-12 h-12 text-[14px]',
        xl: 'w-16 h-16 text-[18px]',
    }

    return (
        <div
            className={`rounded-full flex items-center justify-center font-display font-bold overflow-hidden border ${sizes[size]} ${className}`}
        >
            {src ? (
                <img src={src} alt={alt} className="w-full h-full object-cover" />
            ) : (
                <span className="text-on-surface-dark">{alt ? alt.charAt(0) : '?'}</span>
            )}
        </div>
    )
}
