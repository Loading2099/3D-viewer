import { useRef } from 'react'

export default function UI({ setModelUrl, loading, error }) {
  const inputRef = useRef()

  const handleFile = (file) => {
    if (!file) return
    setModelUrl(file)
  }

  return (
    <div style={panel}>
      <h2 style={{ margin: 0 }}>3D Viewer</h2>

      <p style={{ opacity: 0.6, fontSize: 12 }}>
        Drag & Drop GLB / GLTF
      </p>

      <button style={btn} onClick={() => inputRef.current.click()}>
        Upload Model
      </button>

      <input
        ref={inputRef}
        type="file"
        accept=".glb,.gltf"
        style={{ display: 'none' }}
        onChange={(e) => setModelUrl(e.target.files[0])}
      />

      {/* 🔥 STATUS BLOCK */}
      <div style={{ marginTop: 20 }}>
        {loading && <p style={loadingText}>⏳ Loading model...</p>}

        {error && <p style={errorText}>❌ {error}</p>}
      </div>
    </div>
  )
}

const panel = {
  width: '280px',
  height: '100%',
  padding: '20px',
  color: '#fff',
  background: 'rgba(20,20,20,0.6)',
  backdropFilter: 'blur(12px)',
  borderRight: '1px solid rgba(255,255,255,0.08)',
  display: 'flex',
  flexDirection: 'column',
  gap: '12px'
}

const btn = {
  padding: '10px',
  borderRadius: 10,
  border: 'none',
  cursor: 'pointer',
  background: '#4f46e5',
  color: 'white'
}

const loadingText = {
  color: '#fbbf24',
  fontSize: 12
}

const errorText = {
  color: '#ef4444',
  fontSize: 12
}