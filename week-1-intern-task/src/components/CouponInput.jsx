export function CouponInput({ coupon, isSyncing, error, onCouponChange, applyCoupon }) {
  const handleApply = () => {
    if (!isSyncing) {
      applyCoupon(coupon);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleApply();
    }
  };

  return (
    <div style={{ marginTop: '16px' }}>
      <input
        value={coupon}
        onChange={(e) => onCouponChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Enter Promo Voucher Code"
        style={{
          padding: '8px',
          width: '200px',
          marginRight: '10px',
          border: '1px solid #cbd5e1',
          borderRadius: '4px',
        }}
      />
      <button
        onClick={handleApply}
        disabled={isSyncing}
        style={{
          padding: '8px 16px',
          background: '#0f172a',
          color: '#fff',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
        }}
      >
        {isSyncing ? 'Validating...' : 'Apply Voucher'}
      </button>
      {error && <p style={{ color: '#ef4444', marginTop: '8px' }}>{error}</p>}
    </div>
  );
}
