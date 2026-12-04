import {
    Activity,
    LayoutDashboard,
    Dumbbell,
    CalendarDays,
    Settings,
    HeartPulse,
} from 'lucide-react'

const navigation = [
    { label: 'Dashboard', icon: LayoutDashboard, active: true },
    { label: 'Cycle Tracking', icon: CalendarDays, active: false },
    { label: 'Workouts', icon: Dumbbell, active: false },
    { label: 'Progress', icon: Activity, active: false },
]

export default function Sidebar() {
    return (
        <aside className="w-full shrink-0 bg-slate-950 p-5 text-white lg:min-h-screen lg:w-64">
            <div className="mb-8 flex items-center gap-3">
                <div className="rounded-xl bg-violet-500 p-2">
                    <HeartPulse size={24} />
                </div>
                <div>
                    <h1 className="text-lg font-bold">Flowstate Fitness</h1>
                    <p className="text-xs text-slate-400">Every phase has its power.</p>
                </div>
            </div>

            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Menu
            </p>

            <nav className="flex gap-2 overflow-x-auto lg:flex-col">
                {navigation.map((item) => {
                    const Icon = item.icon

                    return (
                        <div
                            key={item.label}
                            className={`flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium ${item.active
                                ? 'bg-violet-600 text-white'
                                : 'text-slate-400'
                                }`}
                        >
                            <Icon size={19} />
                            {item.label}
                        </div>
                    )
                })}
            </nav>

            <div className="mt-8 hidden border-t border-slate-800 pt-6 lg:block">
                <div className="flex items-center gap-3 px-3 py-2 text-sm text-slate-400">
                    <Settings size={19} />
                    Settings
                </div>
            </div>
        </aside>
    )
}
