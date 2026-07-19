export function ProductListCard({ onAdd }) {
  const catalog = [
    { id: 'prod-101', name: 'Cloud Engineering Monitor Ultra', price: 299, qunatity: 1 },
    { id: 'prod-102', name: 'Mechanical Keyboard (Linear Red Switches)', price: 89, qunatity: 1 },
    { id: 'prod-103', name: 'USB-C Thunderbolt Quad Docking Station', price: 149, qunatity: 1 },
  ];

  return (
    <div style={{ padding: '16px', border: '1px solid #e2e8f0', borderRadius: '8px', marginBottom: '20px' }}>
      <h2>Available Fleet Inventory</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
        {catalog.map((p) => (
          <button
            key={p.id}
            onClick={() => onAdd(p)}
            style={{
              padding: '8px 12px',
              cursor: 'pointer',
              background: '#2563eb',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
            }}
          >
            Add {p.name} (${p.price})
          </button>
        ))}
      </div>
    </div>
  );
}
