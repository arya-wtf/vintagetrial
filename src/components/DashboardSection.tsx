import mockupFull from '../assets/mockup_full.png'

const tabs = ['Portfolio', 'Reporting', 'Clients', 'Compliance', 'Agents']

export default function DashboardSection() {
    return (
        <section className="py-24 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="section-label mb-4 block justify-center">
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                            <rect width="12" height="12" rx="3" fill="#3a44e8" fillOpacity="0.15" />
                            <path d="M3 6h6M6 3v6" stroke="#3a44e8" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                        The Operating System
                    </span>
                    <h2 className="section-heading mb-4">
                        Built for Enterprise,<br />Designed for Speed
                    </h2>
                    <p className="section-subheading mx-auto">
                        One unified platform to manage every workflow in your family office. No spreadsheets, no silos —
                        just intelligent agents orchestrating everything in real time.
                    </p>
                </div>

                {/* Fake tab bar */}
                <div className="flex items-center gap-1 border border-gray-200 rounded-xl p-1 bg-gray-50 w-fit mx-auto mb-10">
                    {tabs.map((tab, i) => (
                        <button
                            key={tab}
                            className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-150 ${i === 0
                                    ? 'bg-white text-brand-700 shadow-card border border-gray-200'
                                    : 'text-gray-500 hover:text-gray-800 hover:bg-white/60'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Dashboard mockup — full width with layered shadow */}
                <div className="relative group">
                    {/* Background gradient blob */}
                    <div className="absolute -inset-8 rounded-[40px] bg-gradient-to-br from-brand-50 via-brand-100/50 to-white opacity-80 blur-3xl" />

                    <div className="relative rounded-3xl overflow-hidden border border-gray-200 shadow-[0_32px_80px_-12px_rgba(58,68,232,0.2)] group-hover:shadow-[0_40px_100px_-12px_rgba(58,68,232,0.3)] transition-shadow duration-500">
                        {/* Fake browser chrome */}
                        <div className="bg-gray-100 border-b border-gray-200 px-4 py-3 flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-400" />
                            <div className="w-3 h-3 rounded-full bg-yellow-400" />
                            <div className="w-3 h-3 rounded-full bg-green-400" />
                            <div className="flex-1 mx-4">
                                <div className="bg-white rounded-md px-3 py-1 text-xs text-gray-400 border border-gray-200 max-w-xs mx-auto text-center">
                                    app.vintage.io/dashboard
                                </div>
                            </div>
                        </div>
                        <img
                            src={mockupFull}
                            alt="Vintage dashboard — full operating system view"
                            className="w-full h-auto"
                            loading="lazy"
                        />
                    </div>
                </div>

                {/* Stats row */}
                <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
                    {[
                        { value: '$450B+', label: 'AUM under management' },
                        { value: '200+', label: 'Family offices onboarded' },
                        { value: '98.9%', label: 'Platform uptime SLA' },
                        { value: '12×', label: 'Faster reporting cycles' },
                    ].map(stat => (
                        <div key={stat.label} className="text-center p-6 card hover:border-brand-200 transition-colors">
                            <p className="text-3xl font-bold tracking-tighter text-brand-700 mb-1">{stat.value}</p>
                            <p className="text-sm text-gray-500 leading-snug">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
