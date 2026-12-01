import HeroSection from '../components/organisms/HeroSection'
import MarqueeRibbon from '../components/organisms/MarqueeRibbon'
import ServicesSection from '../components/organisms/ServicesSection'
import PortfolioSection from '../components/organisms/PortfolioSection'
import TeamSection from '../components/organisms/TeamSection'
import PricingSection from '../components/organisms/PricingSection'
import FAQSection from '../components/organisms/FAQSection'
import CTASection from '../components/organisms/CTASection'

export default function HomePage() {
    const handleClaim = (val) => {
        alert(`Selamat! Alamat nowa.io/${val} siap dikonsultasikan. Menghubungi tim engineer NOWA...`)
    }

    return (
        <div>
            <HeroSection onClaim={handleClaim} />
            <MarqueeRibbon />
            <ServicesSection />
            <PortfolioSection />
            <TeamSection />
            <PricingSection />
            <FAQSection />
            <CTASection onClaim={handleClaim} />
        </div>
    )
}
