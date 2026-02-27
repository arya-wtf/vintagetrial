interface FeatureRowProps {
    label: string
    heading: string
    description: string
    bullets: string[]
    mockupSrc: string
    mockupAlt: string
    direction?: 'left' | 'right'
    ctaLabel?: string
}

export default function FeatureRow({
    label,
    heading,
    description,
    bullets,
    mockupSrc,
    mockupAlt,
    direction = 'left',
    ctaLabel = 'Learn more',
}: FeatureRowProps) {
    const isLeft = direction === 'left'

    return (
        <section className={`py-20 ${isLeft ? 'bg-white' : 'bg-gray-50'}`}>
            <div className="max-w-7xl mx-auto px-6">
                <div className={`flex flex-col ${isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-16`}>
                    {/* Text */}
                    <div className="flex-1 max-w-xl">
                        <span className="section-label mb-4 block">
                            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                                <rect x="1" y="1" width="10" height="10" rx="2" fill="#3a44e8" fillOpacity="0.15" />
                                <rect x="3" y="3" width="6" height="6" rx="1" fill="#3a44e8" />
                            </svg>
                            {label}
                        </span>
                        <h2 className="section-heading mb-4">{heading}</h2>
                        <p className="section-subheading mb-8">{description}</p>

                        {/* Bullet list */}
                        <ul className="space-y-3 mb-8">
                            {bullets.map((b, i) => (
                                <li key={i} className="flex items-start gap-3">
                                    <div className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-brand-50 border border-brand-100 flex items-center justify-center">
                                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                                            <path d="M2 5l2 2 4-4" stroke="#3a44e8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                    <span className="text-sm text-gray-600 leading-relaxed">{b}</span>
                                </li>
                            ))}
                        </ul>

                        <a href="#" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-800 group transition-colors">
                            {ctaLabel}
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="group-hover:translate-x-1 transition-transform">
                                <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </a>
                    </div>

                    {/* Mockup */}
                    <div className="flex-1 w-full">
                        <div className="relative group">
                            {/* Decorative glow */}
                            <div className={`absolute -inset-4 rounded-3xl bg-gradient-to-br from-brand-100 to-brand-200 opacity-0 group-hover:opacity-60 transition-opacity duration-500 blur-2xl`} />
                            <div className="relative card overflow-hidden shadow-feature">
                                <img
                                    src={mockupSrc}
                                    alt={mockupAlt}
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
