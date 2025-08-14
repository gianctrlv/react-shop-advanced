import React from 'react'

export default function Header({ count, onToggleCart }) {
  return (
    <header className="header container">
      <div className="brand">
        <div className="logo" aria-hidden="true">🛍️</div>
        <h1>Gian's Shop So Mini</h1>
      </div>
      <div className="cart">
        <button className="cart-btn" onClick={onToggleCart} aria-label="Toggle cart panel">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M7 4h-2l-1 2h2l3.6 7.59-1.35 2.45A1.99 1.99 0 0 0 10 19h9v-2h-8.42c-.14 0-.25-.11-.25-.25l.03-.12L11.1 14h5.45a2 2 0 0 0 1.79-1.11l3.58-7.16A1 1 0 0 0 21 4H7z"/>
          </svg>
          <span>Cart</span>
        </button>
        <span className="badge" style={{ transform: `scale(${count ? 1 : 0})` }}>{count}</span>
      </div>
    </header>
  )
}
