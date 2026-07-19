import Navbar from './components/Navbar'
import Hero from './components/Hero'
import CarrierMarquee from './components/CarrierMarquee'
import HowItWorks from './components/HowItWorks'
import Commercial from './components/Commercial'
import PersonalLines from './components/PersonalLines'
import ServiceArea from './components/ServiceArea'
import Team from './components/Team'
import QuoteForm from './components/QuoteForm'
import Faq from './components/Faq'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <CarrierMarquee />
        <Commercial />
        <HowItWorks />
        <PersonalLines />
        <ServiceArea />
        <Team />
        <QuoteForm />
        <Faq />
      </main>
      <Footer />
    </>
  )
}
