function SiteHeader() {
  const menuItems = [
    { label: '首页', active: true },
    { label: '并夕夕商家入驻' },
    { label: '热点资讯' },
    { label: '社会招聘' },
    { label: '校园招聘' },
    { label: '招采平台' },
    { label: '帮助中心' },
    { label: '举报平台' },
    { label: '分享赚钱' },
    { label: '查快递' },
  ]

  return (
    <header className="header-shell">
      <div className="header-inner">
        <a className="brand-link" href="#" aria-label="并夕夕首页">
          <img className="brand-logo" src="/pdd/pdd_logo_v2.png" alt="并夕夕" />
        </a>

        <nav className="header-nav" aria-label="顶部导航">
          {menuItems.map((item) => (
            <a key={item.label} href="#" className={item.active ? 'is-active' : ''}>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default SiteHeader