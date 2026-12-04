
import { Clock3, Dumbbell } from 'lucide-react'

interface WorkoutCardProps {
    name: string
    date: string
    duration: string
    exercises: number
    category: string
}

export default function WorkoutCard({
    name,
    date,
    duration,
    exercises,
    category,
}: WorkoutCardProps) {
    return (
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 py-4 last:border-0">
            <div className="flex min-w-0 items-center gap-3">

                <div className="min-w-0">
                    <h4 className="truncate font-semibold text-slate-800">{name}</h4>
                    <p className="text-xs text-slate-500">{date} · {category}</p>
                </div>
            </div>

            <div className="shrink-0 text-right">
                <p className="flex items-center justify-end gap-1 text-sm font-medium text-slate-700">
                    <Clock3 size={14} />
                    {duration}
                </p>
                <p className="text-xs text-slate-500">{exercises} exercises</p>
            </div>
        </div>
    )
}
