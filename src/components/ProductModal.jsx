import React from 'react'

export default function ProductModal({ product, onClose, onAdd }) {
  if (!product) return null

  const { image, name, price, description } = product
  const formatPrice = (value) => {
    try {
      return new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' }).format(value)
    } catch { return `₱${value}` }
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose} aria-label="Close">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M18.3 5.71L12 12l6.3 6.29-1.41 1.42L10.59 13.4 4.3 19.71 2.89 18.3 9.17 12 2.89 5.71 4.3 4.29l6.29 6.3 6.29-6.3z"/></svg>
        </button>
        <div className="modal-media">
          <img src={image} alt={name} />
        </div>
        <div className="modal-body">
          <h2 className="modal-title">{name}</h2>
          <p className="modal-price">{formatPrice(price)}</p>
          <p className="modal-desc">{description}</p>
          <div className="modal-actions">
            <button className="btn btn-outline" onClick={onClose}>Close</button>
            <button className="btn btn-primary" onClick={() => onAdd(product)}>Add to Cart</button>
          </div>
        </div>
      </div>
    </div>
  )
}
