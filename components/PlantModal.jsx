import { useState } from 'react'

function PlantModal({ position, onPlant, onClose }) {
  const [message, setMessage] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!message.trim()) return
    onPlant(message)
  }

  return (
    <div style={{
      position: 'absolute',
      left: `${position.x}%`,
      top: `${position.y}%`,
      transform: 'translate(-50%, -110%)',
      background: '#0f2210',
      border: '1px solid #3a6b3a',
      borderRadius: '14px',
      padding: '16px',
      zIndex: 100,
      minWidth: '220px',
    }}>
      <p style={{ color: '#7dcc8a', fontSize: '12px', marginBottom: '8px' }}>
        🌱 plant a thonk here
      </p>
      <form onSubmit={handleSubmit}>
        <textarea
          autoFocus
          value={message}
          onChange={e => setMessage(e.target.value)}
          placeholder="what are you thinking..."
          rows={3}
          style={{
            width: '100%',
            background: '#162b12',
            border: '1px solid #3a6b3a',
            borderRadius: '8px',
            color: '#c8dfc0',
            padding: '8px',
            fontSize: '13px',
            resize: 'none',
            fontFamily: 'inherit',
          }}
        />
        <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
          <button type="submit" style={{
            flex: 1, background: '#2a5a2a', border: 'none',
            color: '#c8dfc0', borderRadius: '8px', padding: '6px',
            cursor: 'pointer', fontSize: '12px'
          }}>
            plant it 🌿
          </button>
          <button type="button" onClick={onClose} style={{
            background: 'transparent', border: '1px solid #3a6b3a',
            color: '#5a8a5a', borderRadius: '8px', padding: '6px 10px',
            cursor: 'pointer', fontSize: '12px'
          }}>
            ✕
          </button>
        </div>
      </form>
    </div>
  )
}
export default PlantModal