import FeaturesSection from '../../components/landingcomponents/FeaturesSection'
import Footer from '../../components/landingcomponents/Footer'
import HeroSection from '../../components/landingcomponents/HeroSection'
import Navbar from '../../components/landingcomponents/Navbar'
import StatsSection from '../../components/landingcomponents/StatsSection'

/** @typedef {import('../../types/components').LandingPageProps} LandingPageProps */

/** @param {LandingPageProps} props */
function LandingPage(props) {
  void props
  return (
    <main className="min-h-dvh overflow-hidden bg-white text-slate-900">
      <div className="flex min-h-dvh flex-col justify-center bg-[radial-gradient(ellipse_at_4%_62%,#ffe5c7,transparent_38%),radial-gradient(ellipse_at_96%_27%,#dce1ff,transparent_40%),linear-gradient(#eeece5,#faf9f5)] px-5 pt-24 md:px-[max(10%,calc((100%-1280px)/2))]">
        <Navbar />
        <HeroSection />
      </div>
      <StatsSection />
      <FeaturesSection />
      <Footer />
    </main>
  )
}

export default LandingPage
