import { useState, useRef } from 'react'
import "../components/GardenBackground.css"; 
import Flower from '../components/Flower'
import PlantModal from '../components/PlantModal'

const DUMMY_THOUGHTS = [
  { id: '1', message: "do clouds remember where they've been?", x: 12, y: 62, waterCount: 7 },
  { id: '2', message: "i think silence has its own grammar",    x: 22, y: 72, waterCount: 3 },
  { id: '3', message: "every ending is just a shy beginning",   x: 35, y: 58, waterCount: 10 },
  { id: '4', message: "the moon looks lonely tonight",          x: 48, y: 68, waterCount: 5 },
  { id: '5', message: "what if trees dream in slow motion?",    x: 72, y: 60, waterCount: 0 },
]

function Garden() {
   
  const gardenRef = useRef(null)
  const [thoughts, setThoughts]     = useState(DUMMY_THOUGHTS)//ill load dummy thoughts
  const [isPlanting, setIsPlanting] = useState(false)//for later
  const [clickPos, setClickPos]     = useState(null)//for later

  function handleGardenClick(e) {
    if (e.target !== gardenRef.current) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setClickPos({ x, y })
    setIsPlanting(true)
  }

  function handlePlant(message) {
    const newThought = {
      id: Date.now().toString(),
      message,
      x: clickPos.x,
      y: clickPos.y,
      waterCount: 0,
    }
    setThoughts(prev => [...prev, newThought])
    setIsPlanting(false)
  }//adding data works after firebase

  function handleWater(id) {
    setThoughts(prev =>
      prev.map(t => t.id === id
        ? { ...t, waterCount: t.waterCount + 1 }
        : t
      )
    )
  }

  return (
    <div className="garden-container">
      <div className="garden-bg"></div>
    <div
      ref={gardenRef}
      onClick={handleGardenClick}
      style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden' }}
    >
      

      {thoughts.map(thought => (
        <Flower
          key={thought.id}
          thought={thought}
          onWater={() => handleWater(thought.id)}
        />
      ))}

      {isPlanting && (
        <PlantModal
          position={clickPos}
          onPlant={handlePlant}
          onClose={() => setIsPlanting(false)}
        />
      )}
    </div>
    </div>
  )
  
}

export default Garden