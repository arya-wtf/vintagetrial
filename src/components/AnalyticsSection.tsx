import mockup2 from '../assets/mockup2.png'

export default function AnalyticsSection() {
    return (
        <section className="py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    {/* Text */}
                    <div className="flex-1 max-w-lg">
                        <span className="section-label mb-4 block">
                            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                                <path d="M2 9L5 5L8 7L11 2" stroke="#3a44e8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            Reporting & Analytics
                        </span>
                        <h2 className="section-heading mb-4">
                            From Unstructured Data to a Polished Board-Ready Report
                        </h2>
                        <p className="section-subheading mb-8">
                            Vintage agents ingest custodian feeds, reconcile data, and auto-generate
                            investor reports with charts, commentary, and performance attribution — in minutes, not days.
                        </p>

                        <div className="space-y-4 mb-8">
                            {[
                                { icon: '📊', title: 'Multi-custodian aggregation', desc: 'Unified view across Goldman, Schwab, Fidelity, and 200+ custodians' },
                                { icon: '🤖', title: 'AI-written commentary', desc: 'Agents draft portfolio commentary in your house style, reviewed by you' },
                                { icon: '📤', title: 'One-click distribution', desc: 'Send branded PDF reports to clients directly from Vintage' },
                            ].map(item => (
                                <div key={item.title} className="flex items-start gap-4 p-4 card hover:border-brand-200 transition-all duration-200">
                                    <span className="text-2xl flex-shrink-0">{item.icon}</span>
                                    <div>
                                        <p className="text-sm font-semibold text-gray-900 mb-0.5">{item.title}</p>
                                        <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <a href="#" className="btn-primary">
                            See Reporting in Action
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </a>
                    </div>

                    {/* Mockup */}
                    <div className="flex-1 w-full">
                        <div className="relative group">
                            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-brand-100 to-brand-50 opacity-0 group-hover:opacity-80 blur-2xl transition-opacity duration-500" />
                            <div className="relative card shadow-feature overflow-hidden">
                                <img
                                    src={mockup2}
                                    alt="Portfolio performance analytics chart"
                                    className="w-full h-auto rounded-2xl group-hover:scale-[1.01] transition-transform duration-500"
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
