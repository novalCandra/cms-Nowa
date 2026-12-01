import React from 'react'

export default function FAQItem({
    question,
    answer,
}) {
    const [open, setOpen] = React.useState(false)

    return (
        <div className="faq-item bg-surface-container-lowest dark:bg-[#171328] rounded-2xl border-[1.5px] border-surface-container-highest dark:border-white/10 overflow-hidden transition-all duration-200">
            <button
                className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                onClick={() => setOpen((prev) => !prev)}
                type="button"
            >
                <span className="font-headline-sm text-headline-sm text-on-surface dark:text-white font-bold text-base md:text-lg">
                    {question}
                </span>
                <span
                    className={`faq-icon text-primary-container font-extrabold text-2xl transition-transform duration-200 leading-none ml-4 ${open ? 'rotate-45' : ''}`}
                >
                    {open ? '−' : '+'}
                </span>
            </button>
            <div
                className="faq-answer overflow-hidden transition-all duration-300 px-6"
                style={{ maxHeight: open ? 200 : 0 }}
            >
                <p className="font-body-md text-body-md text-secondary dark:text-slate-300 pb-5 leading-relaxed">
                    {answer}
                </p>
            </div>
        </div>
    )
}
