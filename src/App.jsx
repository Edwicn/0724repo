import './App.css'
import FooterInfo from './components/FooterInfo'

function App() {
  return (
    <main className="page-shell">
      <section className="intro-panel" aria-labelledby="page-title">
        <p className="intro-kicker">Pinduoduo Frontend Practice</p>
        <h1 id="page-title">拼多多官网页脚组件练习</h1>
        <p>
          This Vite + React page focuses on recreating the public-site footer
          structure: QR codes, service contacts, footer links, legal records,
          and trust badges.
        </p>
      </section>

      <FooterInfo />
    </main>
  )
}

export default App
