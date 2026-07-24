import { useState } from 'react'
import HeaderSearch from './components/HeaderSearch'
import './App.css'

function App() {
  const [searchTerm, setSearchTerm] = useState('')

  return (
    <main className="app-shell">
      <HeaderSearch
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />

      <section className="page-content" aria-label="页面主体内容">
        <h1>今日推荐</h1>
        <p>
          当前搜索词：
          <strong>{searchTerm || '（暂无）'}</strong>
        </p>
        <p className="hint">基础版本中，搜索按钮仅用于展示，筛选会在输入时发生。</p>
      </section>
    </main>
  )
}

export default App
