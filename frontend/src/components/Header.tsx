type HeaderProps = {
    title: string
    subtitle: string
}
export default function Header({ title, subtitle }: HeaderProps) {
    return (
        <header className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
                <h2 className="mt-1 text-2xl font-bold text-slate-900">
                    {title} </h2>
                <p className="mt-1 text-sm text-slate-500">
                    {subtitle}
                </p>
            </div>
        </header>
    )
}
