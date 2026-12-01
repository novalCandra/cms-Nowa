export default function Input({
    id,
    value,
    onChange,
    placeholder,
    className = '',
    type = 'text',
    disabled = false,
}) {
    return (
        <input
            id={id}
            type={type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            disabled={disabled}
            className={`w-full bg-transparent border-none outline-none font-display text-on-surface dark:text-white placeholder:text-outline-variant/80 dark:placeholder:white/30 px-1 ${className}`}
        />
    )
}
