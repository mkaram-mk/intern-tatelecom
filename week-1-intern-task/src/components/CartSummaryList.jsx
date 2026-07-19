import { useContext } from 'react';
import { CartStateContext } from '../context/CartStateContext';
import { CouponInput } from './CouponInput';

export function CartSummaryList({ onRemove, onCouponChange, applyCoupon }) {
  const { items, coupon, isSyncing, discount, error } = useContext(CartStateContext);
  const subtotal = items.reduce((acc, item) => acc + item.price * item.qunatity, 0);
  const total = subtotal - discount;

  return (
    <div style={{ padding: '16px', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
      <h2>Your Configured Manifest ({items.length})</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {items.map((item) => (
          <li key={item.id} style={{ display: 'flex', alignItems: 'center', padding: '6px 0' }}>
            <span>
              {item.name} {`(${item.qunatity})`} — ${item.price * item.qunatity}
            </span>
            <button
              onClick={() => onRemove(item.id)}
              style={{
                marginLeft: '12px',
                padding: '2px 6px',
                color: '#ef4444',
                border: '1px solid #ef4444',
                background: '#fff',
                cursor: 'pointer',
                borderRadius: '4px',
              }}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>

      <CouponInput
        coupon={coupon}
        isSyncing={isSyncing}
        error={error}
        onCouponChange={onCouponChange}
        applyCoupon={applyCoupon}
      />

      <div style={{ marginTop: '16px', fontWeight: 'bold' }}>
        Total Due: ${total < 0 ? 0 : total}
      </div>
    </div>
  );
}
