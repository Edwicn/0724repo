import { useMemo, useState } from 'react'
import './App.css'
import CategoryNav from './components/CategoryNav'

const categories = [
  { id: 'all', name: 'All', label: '全部' },
  { id: 'food', name: 'Food', label: '食品生鲜' },
  { id: 'daily', name: 'Daily', label: '日用百货' },
  { id: 'digital', name: 'Digital', label: '手机数码' },
  { id: 'home', name: 'Home', label: '家居家装' },
  { id: 'beauty', name: 'Beauty', label: '美妆个护' },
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
