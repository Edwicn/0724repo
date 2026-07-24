const topLinks = [
  '首页',
  '并夕夕商家入驻',
  '热点资讯',
  '社会招聘',
  '校园招聘',
  '招采平台',
  '帮助中心',
  '举报平台',
  '分享赚钱',
  '查快递'
]

function HeaderSearch() {
  return (
    <header className="help-header" aria-label="并夕夕首页头部">
      <div className="header-inner">
        <a className="logo-wrap" href="#" aria-label="并夕夕品牌">
          <div className="logo-mark" aria-hidden="true">
            并
          </div>
          <div className="logo-text">
            <span className="logo-title">并夕夕</span>
            <span className="logo-slogan">拼着买，才便宜</span>
          </div>
        </a>

        <nav className="help-nav" aria-label="顶部导航">
          {topLinks.map((link, index) => (
            <a key={link} href="#" className={index === 0 ? 'is-active' : ''}>
              {link}
            </a>
          ))}
        </nav>
      </div>
      <div className="header-divider" />
    </header>
  )
}

export default HeaderSearch
