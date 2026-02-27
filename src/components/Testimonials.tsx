const testimonials = [
    {
        quote: "Vintage cut our quarterly reporting time from 3 weeks to 2 days. The AI agents handle the data aggregation, we just review and approve.",
        name: "Sarah Chen",
        title: "CIO, Meridian Family Office",
        aum: "$2.4B AUM",
        avatar: "SC",
        bg: "bg-brand-600",
    },
    {
        quote: "We replaced four point solutions with Vintage. Compliance monitoring, document management, portfolio analytics — all in one place, finally.",
        name: "James Worthington",
        title: "Managing Director, Worthington Capital",
        aum: "$890M AUM",
        avatar: "JW",
        bg: "bg-brand-800",
    },
    {
        quote: "The agentic workflows for K-1 collection and tax document processing are a game-changer. We used to hire seasonal contractors for this.",
        name: "Maria Rodriguez",
        title: "COO, Fontana Family Office",
        aum: "$1.2B AUM",
        avatar: "MR",
        bg: "bg-gold-500",
    },
]

export default function Testimonials() {
    return (
        <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6">
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="section-label mb-4 block justify-center">
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                            <path d="M2 4.5C2 3.12 3.12 2 4.5 2S7 3.12 7 4.5c0 2.5-2.5 5-2.5 5S2 7 2 4.5z" fill="#3a44e8" fillOpacity="0.3" stroke="#3a44e8" strokeWidth="1" />
                            <path d="M6.5 4.5C6.5 3.12 7.62 2 9 2s2.5 1.12 2.5 2.5c0 2.5-2.5 5-2.5 5S6.5 7 6.5 4.5z" fill="#3a44e8" fillOpacity="0.3" stroke="#3a44e8" strokeWidth="1" />
                        </svg>
                        What Our Clients Say
                    </span>
                    <h2 className="section-heading">
                        Meet & Find Client<br />Multiplier Across Available
                    </h2>
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {testimonials.map((t) => (
                        <div
                            key={t.name}
                            className="card p-8 flex flex-col gap-6 hover:border-brand-200 hover:-translate-y-1 transition-all duration-300 group"
                        >
                            {/* Quote marks */}
                            <svg width="28" height="20" viewBox="0 0 28 20" fill="none" className="text-brand-200 group-hover:text-brand-300 transition-colors">
                                <path d="M0 20V12C0 5.373 4.477 1.12 13.43 0l1.354 2.16C9.995 3.2 7.68 5.44 7.68 9.04H12V20H0zm16 0V12c0-6.627 4.477-10.88 13.43-12L30.784 2.16C25.995 3.2 23.68 5.44 23.68 9.04H28V20H16z" fill="currentColor" />
                            </svg>

                            <p className="text-gray-700 leading-relaxed text-sm flex-1">{t.quote}</p>

                            <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                                <div className={`w-10 h-10 rounded-full ${t.bg} flex items-center justify-center text-xs font-bold text-white flex-shrink-0`}>
                                    {t.avatar}
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                                    <p className="text-xs text-gray-500">{t.title}</p>
                                </div>
                                <span className="ml-auto badge text-xs">{t.aum}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
