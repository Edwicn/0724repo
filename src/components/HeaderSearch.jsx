function HeaderSearch({ searchTerm, onSearchChange }) {
  return (
    <header className="header-search" aria-label="商城头部">
      <div className="header-top-row">
        <div className="brand" aria-label="商城品牌">
          拼多多模拟商城
        </div>
        <div className="cart-shortcut" role="button" tabIndex={0}>
          购物车
        </div>
      </div>

      <div className="search-box">
        <input
          type="search"
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="搜索水果、手机、家居好物"
          aria-label="搜索商品"
        />
        <button type="button">搜索</button>
      </div>

      <nav className="top-nav" aria-label="头部导航">
        <a href="#">首页</a>
        <a href="#">限时秒杀</a>
        <a href="#">百亿补贴</a>
        <a href="#">我的订单</a>
      </nav>
    </header>
  )
}

export default HeaderSearch
