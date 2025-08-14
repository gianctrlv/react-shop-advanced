import React, { useEffect, useMemo, useState } from 'react'
import Header from './components/Header.jsx'
import ProductCard from './components/ProductCard.jsx'
import ProductModal from './components/ProductModal.jsx'
import Cart from './components/Cart.jsx'
import { products } from './data.js'

export default function App() {
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem('cart') || '[]') } catch { return [] }
  })
  const [showCart, setShowCart] = useState(false)
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  const addToCart = (item) => {
    setCart((prev) => [...prev, item])
    console.log(`🛒 Added to cart: ${item.name}`)
  }

  const clearCart = () => setCart([])

  const cartCount = useMemo(() => cart.length, [cart])

  return (
    <div>
      <Header count={cartCount} onToggleCart={() => setShowCart((s) => !s)} />
      <main className="container">
        <section role="list" className="grid">
          {products.map((item) => (
            <ProductCard
              key={item.id}
              item={item}
              onAdd={addToCart}
              onView={setSelected}
            />
          ))}
        </section>
        <footer className="footer">
          <small>© {new Date().getFullYear()} Gian's Shop so Mini</small>
        </footer>
      </main>

      {selected && (
        <ProductModal
          product={selected}
          onClose={() => setSelected(null)}
          onAdd={(p) => { addToCart(p); setSelected(null) }}
        />
      )}

      {showCart && <Cart items={cart} onClear={clearCart} />}
    </div>
  )
}
