// File: src/exercises/Week1Cart.jsx
import React, { useState } from 'react';

export function ShoppingCartApp() {
  const [items, setItems] = useState([]);
  const [coupon, setCoupon] = useState('');
  const [discount, setDiscount] = useState(0);
  const [isSyncing, setIsSyncing] = useState(false);
  const [error, setError] = useState(null);

  const addItem = (product) => {
    // BUG: Allows duplicate items with non-unique identity mapping references
    setItems([...items, product]);
  };

  const removeItem = (productId) => {
    // BUG: Filtering by id removes EVERY row sharing that id, so removing one
    // duplicated product wipes out all copies at once.
    setItems(items.filter((item) => item.id !== productId));
  };

  const applyCouponCode = (code) => {
    setCoupon(code);
    setIsSyncing(true);
    setTimeout(() => {
      if (code === 'SAVE10') {
        setDiscount(10);
        setError(null);
      } else {
        setError('Invalid Coupon Code Provided');
        setDiscount(0);
      }
      setIsSyncing(false);
    }, 600);
  };

  return (
    <div style={{ maxWidth: '720px', margin: '40px auto', fontFamily: 'system-ui, sans-serif', color: '#0f172a' }}>
      <h1>Enterprise Checkout Box</h1>
      <ProductListCard onAdd={addItem} />
      <CartSummaryList
        items={items}
        onRemove={removeItem}
        coupon={coupon}
        onCouponChange={setCoupon}
        discount={discount}
        error={error}
        isSyncing={isSyncing}
        applyCoupon={applyCouponCode}
      />
    </div>
  );
}

function ProductListCard({ onAdd }) {
  const catalog = [
    { id: 'prod-101', name: 'Cloud Engineering Monitor Ultra', price: 299 },
    { id: 'prod-102', name: 'Mechanical Keyboard (Linear Red Switches)', price: 89 },
    { id: 'prod-103', name: 'USB-C Thunderbolt Quad Docking Station', price: 149 }
  ];
  return (
    <div style={{ padding: '16px', border: '1px solid #e2e8f0', borderRadius: '8px', marginBottom: '20px' }}>
      <h2>Available Fleet Inventory</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
        {catalog.map((p) => (
          <button
            key={p.id}
            onClick={() => onAdd(p)}
            style={{ padding: '8px 12px', cursor: 'pointer', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '4px' }}
          >
            Add {p.name} (${p.price})
          </button>
        ))}
      </div>
    </div>
  );
}

function CartSummaryList({ items, onRemove, coupon, onCouponChange, discount, error, isSyncing, applyCoupon }) {
  const subtotal = items.reduce((acc, item) => acc + item.price, 0);
  const total = subtotal - discount;

  return (
    <div style={{ padding: '16px', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
      <h2>Your Configured Manifest ({items.length})</h2>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {items.map((item, idx) => (
          /* ANTI-PATTERN BUG: Dynamic collection arrays keyed by array index */
          <li key={idx} style={{ display: 'flex', alignItems: 'center', padding: '6px 0' }}>
            <span>
              {item.name} — ${item.price}
            </span>
            <button
              onClick={() => onRemove(item.id)}
              style={{ marginLeft: '12px', padding: '2px 6px', color: '#ef4444', border: '1px solid #ef4444', background: '#fff', cursor: 'pointer', borderRadius: '4px' }}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>

      <div style={{ marginTop: '16px' }}>
        <input
          value={coupon}
          onChange={(e) => onCouponChange(e.target.value)}
          placeholder="Enter Promo Voucher Code"
          style={{ padding: '8px', width: '200px', marginRight: '10px', border: '1px solid #cbd5e1', borderRadius: '4px' }}
        />
        <button
          onClick={() => applyCoupon(coupon)}
          disabled={isSyncing}
          style={{ padding: '8px 16px', background: '#0f172a', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          {isSyncing ? 'Validating...' : 'Apply Voucher'}
        </button>
        {error && <p style={{ color: '#ef4444', marginTop: '8px' }}>{error}</p>}
      </div>

      <div style={{ marginTop: '16px', fontWeight: 'bold' }}>
        Total Due: ${total < 0 ? 0 : total}
      </div>
    </div>
  );
}
