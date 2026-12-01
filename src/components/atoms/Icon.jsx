import React from 'react'

export default function Icon({
    icon,
    className = '',
    size = 16,
    color,
}) {
    if (typeof icon === 'string') {
        return (
            <span
                className="material-symbols-outlined"
                style={{ fontSize: size, fontVariationSettings: "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24" }}
                aria-hidden="true"
            >
                {icon}
            </span>
        )
    }

    return React.cloneElement(icon, {
        size,
        className,
        color: color || 'currentColor',
    })
}
