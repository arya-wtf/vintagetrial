import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustBar from './components/TrustBar'
import FeatureRow from './components/FeatureRow'
import DashboardSection from './components/DashboardSection'
import AnalyticsSection from './components/AnalyticsSection'
import Testimonials from './components/Testimonials'
import AutomationGrid from './components/AutomationGrid'
import ComplianceSection from './components/ComplianceSection'
import Footer from './components/Footer'

import mockup1 from './assets/mockup1.png'
import mockup3 from './assets/mockup3.png'

export default function App() {
    return (
        <div className="min-h-screen">
            <Navbar />

            {/* 1. Hero — Unicorn Studio full-bleed */}
            <Hero />

            {/* 2. Trust Bar */}
            <TrustBar />

            {/* 3. Feature #1 — Portfolio */}
            <FeatureRow
                label="Portfolio Management"
                heading="Only Vintage Automates the Real Work of Family Offices"
                description="Most platforms let you view your data. Vintage lets you act on it. Our AI agents proactively identify opportunities, flag exceptions, and execute pre-approved workflows — while you stay in control."
                bullets={[
                    'Real-time portfolio aggregation across all custodians and asset classes',
                    'Automated NAV reconciliation with exception flagging',
                    'Performance attribution and benchmark comparison out of the box',
                    'Custom views for principals, family members, and advisors',
                ]}
                mockupSrc={mockup1}
                mockupAlt="Portfolio management dashboard with asset allocation chart"
                direction="left"
                ctaLabel="Explore Portfolio Features"
            />

            {/* 4. Feature #2 — Client management (reversed) */}
            <FeatureRow
                label="Client Management"
                heading="Build Stronger Client Relationships at Scale"
                description="Vintage gives your family office a single source of truth for every principal, entity, and relationship. Built-in CRM, document vault, and communication logs — all connected to your operational data."
                bullets={[
                    'Entity mapping across trusts, LLCs, and investment vehicles',
                    'Secure client portal for real-time reporting access',
                    'Automated client onboarding and KYC workflow integration',
                    'Meeting notes, tasks, and follow-ups linked to client records',
                ]}
                mockupSrc={mockup3}
                mockupAlt="Client management and CRM dashboard"
                direction="right"
                ctaLabel="See Client Features"
            />

            {/* 5. Dashboard Overview */}
            <DashboardSection />

            {/* 6. Analytics Section */}
            <AnalyticsSection />

            {/* 7. Testimonials */}
            <Testimonials />

            {/* 8. Automation Grid */}
            <AutomationGrid />

            {/* 9. Compliance & Security */}
            <ComplianceSection />

            {/* 10. Footer + CTA */}
            <Footer />
        </div>
    )
}
