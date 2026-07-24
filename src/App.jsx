import { useMemo, useState } from 'react'
import './App.css'
import CategoryNav from './components/CategoryNav'

const categories = [
  { id: 'all', label: '全部' },
  { id: 'food', label: '食品生鲜' },
  { id: 'daily', label: '日用百货' },
  { id: 'digital', label: '手机数码' },
  { id: 'home', label: '家居家装' },
  { id: 'beauty', label: '美妆个护' },
]

const featuredActivities = [
  {
    id: 'daily',
    title: '限时秒杀',
    subtitle: '一元秒',
    className: 'activity-card hero',
  },
  {
    id: 'digital',
    title: '9.9 特卖',
    subtitle: '尖货低价',
    className: 'activity-card deal',
  },
  {
    id: 'food',
    title: '食品超市',
    subtitle: '超值囤货',
    className: 'activity-card market',
  },
]

const products = [
  { id: 1, name: '云南蓝莓 125g', category: 'food', price: 12.9 },
  { id: 2, name: '东北大米 5kg', category: 'food', price: 49.9 },
  { id: 3, name: '抽纸 24 包', category: 'daily', price: 29.9 },
  { id: 4, name: '洗衣凝珠 40 颗', category: 'daily', price: 35.9 },
  { id: 5, name: '蓝牙耳机', category: 'digital', price: 89.0 },
  { id: 6, name: '快充数据线', category: 'digital', price: 15.8 },
  { id: 7, name: '四件套床品', category: 'home', price: 99.0 },
  { id: 8, name: '防滑衣架 20 只', category: 'home', price: 18.8 },
  { id: 9, name: '氨基酸洁面', category: 'beauty', price: 39.0 },
  { id: 10, name: '补水面膜 20 片', category: 'beauty', price: 59.0 },
]

function App() {
  const [activeCategory, setActiveCategory] = useState('all')

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') {
      return products
    }

    return products.filter((product) => product.category === activeCategory)
  }, [activeCategory])

  return (
    <main className="storefront">
      <CategoryNav
        categories={categories}
        featuredActivities={featuredActivities}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      <section className="product-panel" aria-live="polite">
        <header className="product-header">
          <h1>拼团热卖</h1>
          <p>当前分类: {categories.find((c) => c.id === activeCategory)?.label}</p>
        </header>

        <ul className="product-grid">
          {filteredProducts.map((product) => (
            <li key={product.id} className="product-card">
              <p className="product-name">{product.name}</p>
              <p className="product-price">￥{product.price.toFixed(2)}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}

export default App
