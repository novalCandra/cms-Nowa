import Button from '../atoms/Button'

export default function ServiceTab({
    label,
    icon,
    active = false,
    onClick,
}) {
    return (
        <Button
            asChild
            variant={active ? 'primary' : 'ghost'}
            size="md"
            onClick={onClick}
            className="flex items-center gap-2"
        >
            <span>{icon}</span>
            {label}
        </Button>
    )
}
