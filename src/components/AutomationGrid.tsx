const features = [
    {
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="#3a44e8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
        title: 'Agentic Workflows',
        description: 'Pre-built AI agents handle repetitive tasks — from K-1 processing to capital call notices — freeing your team for high-value work.',
    },
    {
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="9" stroke="#3a44e8" strokeWidth="1.5" />
                <path d="M9 12l2 2 4-4" stroke="#3a44e8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
        title: 'Compliance by Default',
        description: 'SOC 2 compliant. Agents enforce your compliance policies automatically — audit trails, approval workflows, and alerts built in.',
    },
    {
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke="#3a44e8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
        title: 'Smart Integrations',
        description: 'Connects to 200+ custodians, accounting platforms, and data providers. Your data flows to Vintage, not the other way around.',
    },
]

export default function AutomationGrid() {
    return (
        <section className="py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-6">
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="section-label mb-4 block justify-center">
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                            <path d="M6 1L7.5 4.5H11L8.25 6.75L9.25 10.5L6 8.25L2.75 10.5L3.75 6.75L1 4.5H4.5L6 1Z" fill="#3a44e8" fillOpacity="0.3" stroke="#3a44e8" strokeWidth="1" />
                        </svg>
                        Automation by Design
                    </span>
                    <h2 className="section-heading mb-4">
                        Automate the Routine,<br />Focus on What Matters
                    </h2>
                    <p className="section-subheading mx-auto">
                        Vintage agents don't just assist — they execute. Configure once, then let
                        intelligent automation handle the operational workload.
                    </p>
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {features.map(f => (
                        <div
                            key={f.title}
                            className="card p-8 group hover:-translate-y-1 hover:border-brand-200 hover:shadow-card-hover transition-all duration-300"
                        >
                            <div className="w-12 h-12 rounded-xl bg-brand-50 border border-brand-100 flex items-center justify-center mb-5 group-hover:bg-brand-100 transition-colors">
                                {f.icon}
                            </div>
                            <h3 className="text-lg font-semibold tracking-tight text-gray-900 mb-2">{f.title}</h3>
                            <p className="text-sm text-gray-500 leading-relaxed">{f.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
