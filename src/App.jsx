import { Nav } from './components/Nav'
import { Hero } from './sections/Hero'
import { IntegrationMarquee } from './sections/IntegrationMarquee'
import { Problem } from './sections/Problem'
import { HowItLooks } from './sections/HowItLooks'
import { HowWeDoIt } from './sections/HowWeDoIt'
import { PullQuote } from './sections/PullQuote'
import { Benefits } from './sections/Benefits'
import { Process } from './sections/Process'
import { Security } from './sections/Security'
import { CTA } from './sections/CTA'
import { Footer } from './sections/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-axon-black text-axon-chalk antialiased">
      <Nav />
      <main>
        <Hero />
        <IntegrationMarquee />
        <Problem />
        <HowItLooks />
        <HowWeDoIt />
        <PullQuote />
        <Benefits />
        <Process />
        <Security />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}
