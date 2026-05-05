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
      <div style={{ 
          position: 'relative', // Allows the button to anchor to the corner
          display: 'flex', 
          justifyContent: 'center', 
          marginBottom: '12px' 
        }}>
          <p style={{ 
            color: '#c1dcc5', 
            fontSize: '12px', 
            margin: 0, 
            display:'inline-block'
          }}>
            🌱 plant a thonk here
          </p>
          
          <button 
            type="button" 
            onClick={onClose} 
            style={{
              position: 'absolute', // Pulls it out of the flow to the top-right
              right: '-4px',
              top: '-4px',
              background: 'transparent', 
              border: '1px solid #3a6b3a',
              color: '#5a8a5a', 
              borderRadius: '8px', 
              padding: '2px 6px',
              cursor: 'pointer', 
              fontSize: '10px'
            }}
          >
            ✕
          </button>
        </div>

            <form onSubmit={handleSubmit}>
              <textarea
                autoFocus
                value={message}
                onChange={e => setMessage(e.target.value)}
                placeholder="what are you thinking..."
                rows={3}
                style={{
                  width: '80%',
                  background: '#162b12',
                  border: '1px solid #3a6b3a',
                  borderRadius: '8px',
                  color: '#c8dfc0',
                  padding: '10px',
                  fontSize: '13px',
                  resize: 'none',
                  fontFamily: 'inherit',
                }}
              />
                  <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                    <button type="submit" style={{
                      flex: 1,     background: 'green', border: 'none',
                      color: '#c8dfc0', borderRadius: '8px', padding: '6px',
                      cursor: 'pointer', fontSize: '12px'
                    }}>
                      plant it 🌿
                    </button>
          
        </div>
      </form>
    </div>
  )
}
export default PlantModal