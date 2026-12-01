export default function Divider({
    className = '',
    orientation = 'horizontal',
}) {
    return (
        <div
            className={`w-full h-[1.5px] bg-outline/30 dark:bg-white/10 ${orientation === 'vertical' ? 'h-full w-[1.5px]' : ''} ${className}`}
        />
    )
}
