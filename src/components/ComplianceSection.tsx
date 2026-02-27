import mockup3 from '../assets/mockup3.png'

const complianceItems = [
    { label: 'SOC 2 Type II', icon: '🔐' },
    { label: 'ISO 27001', icon: '🛡️' },
    { label: 'GDPR Compliant', icon: '🇪🇺' },
    { label: 'SEC Registered', icon: '📋' },
]

export default function ComplianceSection() {
    return (
        <section className="py-24 bg-brand-950 overflow-hidden relative">
            {/* Background glows */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-700/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-800/20 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    {/* Text */}
                    <div className="flex-1 max-w-xl">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-widest uppercase text-brand-300 mb-4">
                            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                                <path d="M6 1L7.5 5H11L8.5 7.5L9.5 11L6 9L2.5 11L3.5 7.5L1 5H4.5L6 1Z" fill="#818cf8" fillOpacity="0.4" stroke="#818cf8" strokeWidth="1" />
                            </svg>
                            Security &amp; Compliance
                        </span>
                        <h2 className="text-4xl font-bold tracking-tighter text-white mb-4 leading-tight">
                            Built for the Security &amp; Compliance Needs of Family Offices
                        </h2>
                        <p className="text-lg text-brand-200 leading-relaxed mb-10">
                            Family offices handle some of the world's most sensitive financial data.
                            Vintage is built from the ground up with enterprise-grade security, regulatory compliance,
                            and granular access controls baked in — not bolted on.
                        </p>

                        {/* Compliance badges */}
                        <div className="flex flex-wrap gap-3 mb-10">
                            {complianceItems.map(item => (
                                <div
                                    key={item.label}
                                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                                >
                                    <span className="text-base">{item.icon}</span>
                                    <span className="text-sm font-medium text-white">{item.label}</span>
                                </div>
                            ))}
                        </div>

                        <a href="#" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-brand-700 text-sm font-semibold hover:bg-brand-50 active:scale-95 transition-all shadow-sm">
                            View Security Overview
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </a>
                    </div>

                    {/* Mockup */}
                    <div className="flex-1 w-full">
                        <div className="relative group">
                            <div className="absolute -inset-4 rounded-3xl bg-brand-600/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
                                <img
                                    src={mockup3}
                                    alt="AI compliance task queue"
                                    className="w-full h-auto group-hover:scale-[1.01] transition-transform duration-500"
                                    loading="lazy"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
