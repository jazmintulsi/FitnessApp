export default function CyclePhaseCard() {
    // Temporary mock data
    const phase = 'Follicular'
    const cycleDay = 8
    const energyDescription =
        'Your energy may be starting to increase. A good time to focus on building strength and momentum.'

    return (

        <div className="flex items-center gap-5">
            {/* Circular indicator */}
            <div className="flex h-48 w-48 shrink-0 items-center justify-center rounded-full border-[6px] border-violet-200 bg-violet-50">
                <div className="text-center">
                    <p className="text-4xl font-bold text-violet-700">
                        DAY {cycleDay}
                    </p>
                    <p className="text-sm text-violet-700">of your cycle</p>
                </div>
            </div>

            {/* Phase information */}
            <div>
                <h4 className="text-2xl font-bold text-slate-900">
                    {phase} Phase
                </h4>

                <p className="mt-2 text-sm leading-5 text-slate-500">
                    {energyDescription}
                </p>
            </div>
        </div>
    )
}
