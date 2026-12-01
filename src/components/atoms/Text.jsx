export default function Text({
    children,
    as = 'span',
    className = '',
    color = 'on-surface',
}) {
    const Comp = as
    const colorMap = {
        'on-surface': 'text-on-surface',
        primary: 'text-primary-container',
        secondary: 'text-secondary',
        outline: 'text-outline',
        'on-primary': 'text-on-primary',
        'on-primary-container': 'text-on-primary-container',
        'on-tertiary-container': 'text-on-tertiary-container',
        inverse: 'text-inverse-on-surface',
        'surface-bright': 'text-surface-bright',
        muted: 'text-outline-variant',
    }

    return (
        <Comp className={`font-display ${colorMap[color] || colorMap['on-surface']} ${className}`}>
            {children}
        </Comp>
    )
}
