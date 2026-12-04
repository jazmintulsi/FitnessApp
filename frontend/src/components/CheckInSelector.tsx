
import type { LucideIcon } from 'lucide-react'

type CheckInOption = {
    label: string
    subtitle: string
    value: string
    icon: LucideIcon
}

type CheckInSelectorProps = {
    options: CheckInOption[]
    value: string | null
    onChange: (value: string) => void
}

export default function CheckInSelector({
    options,
    value,
    onChange,
}: CheckInSelectorProps) {
    return (
        <div className="grid grid-cols-5 gap-2">
            {options.map((option) => {
                const Icon = option.icon
                const selected = value === option.value

                return (
                    <button
                        key={option.value}
                        type="button"
                        onClick={() => onChange(option.value)}
                        aria-pressed={selected}
                        className={`flex flex-col items-center justify-center gap-2 rounded-xl border p-3 transition-all ${selected
                            ? 'border-purple-400 bg-purple-50 text-purple-700'
                            : 'border-gray-100 text-gray-500 hover:border-purple-200 hover:bg-purple-50/50'
                            }`}
                    >
                        <Icon size={28} strokeWidth={1.7} />

                        <span className="text-sm font-medium">
                            {option.label}
                        </span>
                        <span className="text-xs text-slate-500">
                            {option.subtitle}
                        </span>
                    </button>
                )
            })}
        </div>
    )
}
