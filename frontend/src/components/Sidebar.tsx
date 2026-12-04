import {
    Activity,
    LayoutDashboard,
    Dumbbell,
    CalendarDays,
    Settings,
    HeartPulse,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'

const navigation = [
    {
        label: 'Dashboard',
        icon: LayoutDashboard,
        path: '/',
    },
    {
        label: 'Cycle Tracking',
        icon: CalendarDays,
        path: '/cycle-tracking',
    },
]

const upcomingNavigation = [
    { label: 'Workouts', icon: Dumbbell },
    { label: 'Progress', icon: Activity },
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
                    <p className="text-xs text-slate-400">
                        Every phase has its power.
                    </p>
                </div>
            </div>

            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Menu
            </p>

            <nav className="flex gap-2 overflow-x-auto lg:flex-col">
                {navigation.map((item) => {
                    const Icon = item.icon

                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === '/'}
                            className={({ isActive }) =>
                                `flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${isActive
                                    ? 'bg-violet-600 text-white'
                                    : 'text-slate-400 hover:bg-slate-900 hover:text-white'
                                }`
                            }
                        >
                            <Icon size={19} />
                            {item.label}
                        </NavLink>
                    )
                })}

                {upcomingNavigation.map((item) => {
                    const Icon = item.icon

                    return (
                        <div
                            key={item.label}
                            className={`flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium`}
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