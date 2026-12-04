
import {
    ArrowUpRight,
    Dumbbell,
    FaceSlightlySmiling,
    Moon,
    Zap,
} from 'lucide-react'

import Header from '../components/Header'
import WorkoutCard from '../components/WorkoutCard'
import CyclePhaseCard from '../components/CyclePhaseCard'
import { useState } from 'react'
import CheckInSelector from '../components/CheckInSelector'

import { Link } from 'react-router-dom'
import {
    recentWorkouts,
} from '../data/mockData'

import {
    moodOptions,
    energyOptions,
} from '../data/checkInOptions'

export default function Dashboard() {
    const [energy, setEnergy] = useState<string | null>(null)
    const [mood, setMood] = useState<string | null>(null)

    return (
        <div className="min-h-screen">
            <Header title="Understand your rhythm." subtitle="Fitness built around your body's natural rhythms." />

            {/* Activity and phases */}
            <section className="mb-8 grid grid-cols-1 gap-6 xl:grid-cols-2">
                <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                    <div className="mb-6 flex items-center justify-between">

                        <div className="flex items-center gap-2">
                            <Moon className="text-violet-600" size={20} />
                            <h3 className="font-bold text-slate-900"> Your Current Phase</h3>
                        </div>

                        <Link
                            to="/cycle-tracking"
                            className="flex items-center gap-1 text-sm font-medium text-violet-600 hover:text-violet-800"
                        >
                            Cycle details
                            <ArrowUpRight size={16} />
                        </Link>
                    </div>
                    <CyclePhaseCard />
                </div>

                <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                    <div className="mb-6 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Dumbbell className="text-violet-600" size={20} />
                            <h3 className="font-bold text-slate-900">Recent Workouts</h3>
                        </div>

                        <span className="flex items-center gap-1 text-sm font-medium text-violet-600">
                            View all
                            <ArrowUpRight size={16} />
                        </span>
                    </div>

                    {recentWorkouts.map((workout) => (
                        <WorkoutCard key={workout.name} {...workout} />
                    ))}
                </div>

                {/* <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                    <div className="mb-6 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Activity className="text-violet-600" size={20} />
                            <h3 className="font-bold text-slate-900">Weekly Activity</h3>
                        </div>

                        <span className="rounded-lg bg-violet-50 px-3 py-2 text-xs font-semibold text-violet-700">
                            This week
                        </span>
                    </div>

                    <div className="flex h-52 items-end justify-between gap-3">
                        {weeklyActivity.map((item) => (
                            <div
                                key={item.day}
                                className="flex h-full flex-1 flex-col items-center justify-end gap-3"
                            >
                                <div className="flex h-full w-full items-end justify-center">
                                    <div
                                        className={`w-full max-w-12 rounded-t-lg ${item.workouts
                                            ? 'bg-violet-500'
                                            : 'bg-slate-100'
                                            }`}
                                        style={{ height: `${item.height}%` }}
                                    />
                                </div>

                                <span className="text-xs text-slate-500">
                                    {item.day}
                                </span>
                            </div>
                        ))}
                    </div>
                </div> */}
            </section>

            <section className="mb-8 grid grid-cols-1 gap-6 xl:grid-cols-1">
                <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                    <div className="mb-6 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Zap className="text-violet-600" size={20} />
                            <h3 className="font-bold text-slate-900">How's your energy today?</h3>
                        </div>
                    </div>
                    <CheckInSelector
                        options={energyOptions}
                        value={energy}
                        onChange={setEnergy}
                    />
                </div>

                <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                    <div className="mb-6 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <FaceSlightlySmiling className="text-violet-600" size={20} />
                            <h3 className="font-bold text-slate-900">How's are you feeling today?</h3>
                        </div>
                    </div>
                    <CheckInSelector
                        options={moodOptions}
                        value={mood}
                        onChange={setMood}
                    />
                </div>
            </section>
            {/* Recent workouts
            <section className="grid grid-cols-1 gap-6 xl:grid-cols-1">

            </section> */}
        </div>
    )
}
