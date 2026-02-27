import UnicornScene from 'unicornstudio-react'

export default function Hero() {
    return (
        <section className="relative min-h-[680px] flex items-center overflow-hidden pt-16">
            {/* Unicorn Studio — full-bleed background */}
            <div className="absolute inset-0 z-0">
                <UnicornScene
                    projectId="NxXJBRQDfeneZlo5vOD1"
                    sdkUrl="https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v2.0.5/dist/unicornStudio.umd.js"
                    width="100%"
                    height="100%"
                />
            </div>

            {/* Overlay scrim for text legibility */}
            <div className="absolute inset-0 z-[1] bg-gradient-to-b from-white/10 via-white/20 to-white/60" />

            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 w-full py-24 flex flex-col items-center text-center">
                {/* Badge */}
                <div className="animate-fade-up mb-6">
                    <span className="badge">
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                            <circle cx="6" cy="6" r="3" fill="#3a44e8" />
                            <circle cx="6" cy="6" r="5.5" stroke="#3a44e8" strokeOpacity="0.3" />
                        </svg>
                        Introducing Vintage 2.0 — Now with Agentic Intelligence
                    </span>
                </div>

                {/* Headline */}
                <h1 className="animate-fade-up animate-delay-100 text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-gray-900 max-w-4xl leading-[1.05] mb-6">
                    The Agentic Operating System for{' '}
                    <span className="bg-gradient-to-r from-brand-600 to-brand-800 bg-clip-text text-transparent">
                        Family Offices
                    </span>
                </h1>

                {/* Subtitle */}
                <p className="animate-fade-up animate-delay-200 text-lg md:text-xl text-gray-600 max-w-2xl leading-relaxed mb-10">
                    Vintage orchestrates your entire family office — from portfolio management and compliance
                    to client reporting and document workflows — with intelligent AI agents that work 24/7.
                </p>

                {/* CTAs */}
                <div className="animate-fade-up animate-delay-300 flex flex-wrap items-center justify-center gap-4">
                    <a href="#" className="btn-primary px-7 py-3.5 text-base">
                        Start Free Trial
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </a>
                    <a href="#" className="btn-secondary px-7 py-3.5 text-base group">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-brand-600">
                            <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
                            <path d="M6 5.5l5 2.5-5 2.5V5.5z" fill="currentColor" />
                        </svg>
                        Watch Demo
                    </a>
                </div>

                {/* Social proof micro-snippet */}
                <div className="animate-fade-up animate-delay-400 mt-12 flex items-center gap-3">
                    <div className="flex -space-x-2">
                        {['bg-brand-200', 'bg-gold-400', 'bg-brand-400', 'bg-brand-600'].map((c, i) => (
                            <div key={i} className={`w-8 h-8 rounded-full ${c} border-2 border-white flex items-center justify-center text-xs font-semibold text-white`}>
                                {['JC', 'MW', 'SR', 'LT'][i]}
                            </div>
                        ))}
                    </div>
                    <p className="text-sm text-gray-500">
                        Trusted by <span className="font-semibold text-gray-800">200+ family offices</span> managing $450B+ AUM
                    </p>
                </div>
            </div>
        </section>
    )
}
