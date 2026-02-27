const logos = [
    { name: 'Goldman Sachs', abbr: 'GS' },
    { name: 'Bessemer Trust', abbr: 'BT' },
    { name: 'Rockefeller Capital', abbr: 'RC' },
    { name: 'Northern Trust', abbr: 'NT' },
    { name: 'J.P. Morgan', abbr: 'JP' },
    { name: 'UBS Global Wealth', abbr: 'UB' },
]

export default function TrustBar() {
    return (
        <section className="border-y border-gray-100 bg-gray-50 py-10">
            <div className="max-w-7xl mx-auto px-6">
                <p className="text-center text-xs font-semibold tracking-widest uppercase text-gray-400 mb-8">
                    Trusted by leading family offices & wealth managers
                </p>
                <div className="flex flex-wrap items-center justify-center gap-10">
                    {logos.map(logo => (
                        <div
                            key={logo.name}
                            className="flex items-center gap-2.5 opacity-40 hover:opacity-70 transition-opacity duration-200 group"
                        >
                            <div className="w-8 h-8 rounded-md bg-gray-400 group-hover:bg-brand-600 flex items-center justify-center transition-colors">
                                <span className="text-[9px] font-bold text-white">{logo.abbr}</span>
                            </div>
                            <span className="text-sm font-semibold text-gray-700 whitespace-nowrap">{logo.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
