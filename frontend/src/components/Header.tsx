
import { Bell, Search } from 'lucide-react'

export default function Header() {
    return (
        <header className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
                <h2 className="mt-1 text-2xl font-bold text-slate-900">
                    Understand your rhythm. </h2>
                <p className="mt-1 text-sm text-slate-500">
                    Fitness built around your body's natural rhythms.
                </p>
            </div>

            <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2">
                    <Search size={17} className="text-slate-400" />
                    <span className="text-sm text-slate-400">Search</span>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-3">
                    <Bell size={18} className="text-slate-600" />
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-100 font-semibold text-violet-700">
                    JV
                </div>
            </div>
        </header>
    )
}
