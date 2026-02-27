const footerLinks = {
    Product: ['Portfolio Management', 'Reporting', 'Compliance', 'Client Portal', 'AI Agents'],
    Solutions: ['Single Family Office', 'Multi-Family Office', 'Wealth Advisors', 'Fund Administrators'],
    Resources: ['Documentation', 'API Reference', 'Blog', 'Webinars', 'Case Studies'],
    Company: ['About Us', 'Careers', 'Security', 'Privacy Policy', 'Terms of Service'],
}

export default function Footer() {
    return (
        <footer className="bg-white border-t border-gray-200">
            {/* CTA Banner */}
            <div className="bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 py-20 px-6 relative overflow-hidden">
                {/* decorative blob */}
                <div className="absolute -top-16 -right-16 w-80 h-80 rounded-full bg-brand-500/30 blur-3xl pointer-events-none" />
                <div className="absolute -bottom-16 -left-16 w-80 h-80 rounded-full bg-brand-800/30 blur-3xl pointer-events-none" />

                <div className="max-w-2xl mx-auto text-center relative z-10">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-white mb-4">
                        Close Faster. Operate Smarter.
                    </h2>
                    <p className="text-brand-100 text-lg leading-relaxed mb-8">
                        Join 200+ family offices running their entire operations on Vintage.
                        Start your 30-day free trial — no credit card required.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-4">
                        <a href="#" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-brand-700 text-sm font-semibold hover:bg-brand-50 active:scale-95 transition-all shadow-md hover:shadow-lg">
                            Start Free Trial
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </a>
                        <a href="#" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-white/30 text-white text-sm font-semibold hover:bg-white/10 active:scale-95 transition-all">
                            Talk to Sales
                        </a>
                    </div>
                </div>
            </div>

            {/* Links section */}
            <div className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
                    {/* Brand column */}
                    <div className="col-span-2 md:col-span-1">
                        <div className="flex items-center gap-2.5 mb-4">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-600 to-brand-800 flex items-center justify-center shadow-sm">
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                    <path d="M8 2L14 5.5V10.5L8 14L2 10.5V5.5L8 2Z" fill="white" fillOpacity="0.9" />
                                    <path d="M8 6L11 7.75V11.25L8 13L5 11.25V7.75L8 6Z" fill="white" />
                                </svg>
                            </div>
                            <span className="text-base font-bold tracking-tight text-gray-900">Vintage</span>
                        </div>
                        <p className="text-sm text-gray-500 leading-relaxed max-w-[200px]">
                            The agentic operating system built for the modern family office.
                        </p>
                    </div>

                    {/* Link columns */}
                    {Object.entries(footerLinks).map(([category, links]) => (
                        <div key={category}>
                            <h4 className="text-xs font-semibold tracking-widest uppercase text-gray-400 mb-4">{category}</h4>
                            <ul className="space-y-2.5">
                                {links.map(link => (
                                    <li key={link}>
                                        <a href="#" className="text-sm text-gray-600 hover:text-brand-600 transition-colors">
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="mt-16 pt-8 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-gray-400">© 2025 Vintage Technologies, Inc. All rights reserved.</p>
                    <div className="flex items-center gap-4">
                        {['Twitter', 'LinkedIn', 'GitHub'].map(platform => (
                            <a key={platform} href="#" className="text-xs text-gray-400 hover:text-gray-700 transition-colors">
                                {platform}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    )
}
