import React from 'react'

export default function MarqueeRibbon() {
    const items = [
        'WEB DEVELOPMENT',
        'MACHINE LEARNING & AI',
        'UI/UX DESIGN SYSTEM',
        'FULLSTACK SAAS',
        'CREATIVE INTERACTION',
        'CLOUD ARCHITECTURE',
        'HIGH-CONVERTING LANDING',
        'API & MOBILE BACKEND',
    ]

    return (
        <div className="w-full bg-primary-container text-on-primary overflow-hidden py-4 shadow-sm select-none relative z-20">
            <div className="flex items-center gap-8 whitespace-nowrap animate-[marquee_24s_linear_infinite]">
                <div className="flex items-center gap-8 font-label-md text-label-md tracking-wider uppercase font-extrabold text-on-primary">
                    {items.map((item, i) => (
                        <React.Fragment key={i}>
                            <span>{item}</span>
                            <span className="text-primary-fixed-dim text-xs">◆</span>
                        </React.Fragment>
                    ))}
                </div>
                <div
                    aria-hidden="true"
                    className="flex items-center gap-8 font-label-md text-label-md tracking-wider uppercase font-extrabold text-on-primary"
                >
                    {items.map((item, i) => (
                        <React.Fragment key={i}>
                            <span>{item}</span>
                            <span className="text-primary-fixed-dim text-xs">◆</span>
                        </React.Fragment>
                    ))}
                </div>
            </div>
            <style>
                {`
                    @keyframes marquee {
                        0% { transform: translateX(0%); }
                        100% { transform: translateX(-50%); }
                    }
                `}
            </style>
        </div>
    )
}
