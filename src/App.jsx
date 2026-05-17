import { useState } from 'react'
import ViewerCanvas from './components/ViewerCanvas'
import UI from './components/UI'

export default function App() {
  const [modelUrl, setModelUrl] = useState(null)
  const [loading, setLoading] = useState(false)
  const [dragging, setDragging] = useState(false)

  const loadModel = (file) => {
    if (!file) return

    setLoading(true)
    setModelUrl(URL.createObjectURL(file))

    setTimeout(() => {
      setLoading(false)
    }, 800)
  }

  return (
    <div
      style={{ display: 'flex', width: '100vw', height: '100vh' }}
      onDragOver={(e) => {
        e.preventDefault()
        setDragging(true)
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault()
        setDragging(false)

        const file = e.dataTransfer.files[0]
        loadModel(file)
      }}
    >
      <UI setModelUrl={loadModel} loading={loading} />

      <div style={{ flex: 1, position: 'relative' }}>
        <ViewerCanvas modelUrl={modelUrl} loading={loading} />

        {loading && (
          <div style={overlay}>
            <div style={spinner}></div>
            <p style={{ color: '#fff' }}>Loading model...</p>
          </div>
        )}
      </div>
    </div>
  )
}

const overlay = {
  position: 'absolute',
  inset: 0,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'rgba(0,0,0,0.4)',
  backdropFilter: 'blur(4px)'
}

const spinner = {
  width: 40,
  height: 40,
  border: '4px solid rgba(255,255,255,0.2)',
  borderTop: '4px solid white',
  borderRadius: '50%',
  animation: 'spin 1s linear infinite'
}