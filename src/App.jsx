import SiteHeader from './components/SiteHeader'
import HeroSection from './components/HeroSection'
import CategoryRail from './components/CategoryRail'
import TopicGrid from './components/TopicGrid'
import FooterGuide from './components/FooterGuide'
import './App.css'

function App() {
  return (
    <div className="pdd-app">
      <SiteHeader />
      <HeroSection />

      <main className="content-shell">
        <CategoryRail />
        <TopicGrid />
      </main>

      <FooterGuide />
    </div>
  )
}

export default App
