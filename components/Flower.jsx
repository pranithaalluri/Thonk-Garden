function Flower({ thought, onWater }) {
  const { message, x, y, waterCount } = thought
  const size = 20 + waterCount * 6  // bigger with more water

  return (
    <div
      onClick={e => e.stopPropagation()} // stops garden click firing
      style={{
        position: 'absolute',
        left: `${x}%`,
        top: `${y}%`,
        transform: 'translate(-50%, -50%)',
        zIndex: 10,
        cursor: 'pointer',
        textAlign: 'center',
      }}
    >
      {/* flower emoji for now, SVG drawing comes later */}
      <div style={{ fontSize: `${size}px` }}>
        {waterCount === 0 ? '🌱' : waterCount < 4 ? '🌿' : waterCount < 8 ? '🌸' : '🌺'}
      </div>

      {/* thought bubble on hover - CSS handles this */}
      <div style={{
        position: 'absolute',
        bottom: '110%',
        left: '50%',
        transform: 'translateX(-50%)',
        background: '#0f2210ee',
        border: '1px solid #3a6b3a',
        borderRadius: '10px',
        padding: '8px 12px',
        color: '#c8dfc0',
        fontSize: '12px',
        whiteSpace: 'nowrap',
        fontStyle: 'italic',
        pointerEvents: 'none',
      }}>
        "{message}"
      </div>

      <button
        onClick={onWater}
        style={{
          marginTop: '4px',
          background: '#1a3a1a',
          border: '1px solid #4a7a4a',
          color: '#7dcc8a',
          borderRadius: '20px',
          padding: '2px 10px',
          fontSize: '11px',
          cursor: 'pointer',
        }}
      >
        💧 {waterCount}
      </button>
    </div>
  )
}
export default Flower