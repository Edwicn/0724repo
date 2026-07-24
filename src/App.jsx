import HeaderSearch from './components/HeaderSearch'
import './App.css'

function App() {
  return (
    <main className="app-shell">
      <HeaderSearch />

      <section className="home-hero" aria-label="并夕夕首页横幅">
        <a href="#" className="hero-link" aria-label="首页横幅">
          <div className="hero-copy">
            <h1>并夕夕</h1>
            <p>新电商开创者</p>
            <strong>拼着买 才便宜</strong>
            <span className="download-btn">立即下载</span>
          </div>
        </a>
      </section>
    </main>
  )
}

export default App
