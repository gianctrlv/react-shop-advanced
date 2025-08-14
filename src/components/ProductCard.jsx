import React from 'react'

export default function ProductCard({ item, onAdd, onView }) {
  const { image, name, price, description } = item

  const formatPrice = (value) => {
    try {
      return new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' }).format(value)
    } catch { return `₱${value}` }
  }

  return (
    <article className="card" role="listitem" aria-label={name}>
      <div className="card-image-wrap" onClick={() => onView(item)} style={{cursor:'zoom-in'}}>
        <img className="card-image" src={image} alt={name} loading="lazy" />
      </div>
      <div className="card-body">
        <h3 className="card-title">{name}</h3>
        <p className="card-price">{formatPrice(price)}</p>
        <p className="card-desc">{description}</p>
        <div className="actions">
          <button className="btn btn-outline" onClick={() => onView(item)}>View</button>
          <button
           className="btn btn-success"
           onClick={() => {
           alert(`Thank you for buying ${item.name}!`);
         }}
        >
        Buy Now
      </button>
          <button className="btn btn-primary" onClick={() => onAdd(item)}>Add to Cart</button>
        </div>
      </div>
    </article>
  )
}
