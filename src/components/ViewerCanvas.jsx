import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import Model from './Model'

export default function ViewerCanvas({ modelUrl, loading }) {
  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <Canvas camera={{ position: [3, 3, 3], fov: 50 }}>
        <color attach="background" args={['#1a1a1a']} />

        <ambientLight intensity={1} />
        <directionalLight position={[5, 5, 5]} intensity={2} />

        <Model url={modelUrl} />

        <OrbitControls />
      </Canvas>

      {/* 🔥 SPINNER OVERLAY */}
      {loading && (
        <div style={overlay}>
          <div style={spinner}></div>
          <p style={{ marginTop: 10, color: '#fff', fontSize: 12 }}>
            Loading model...
          </p>
        </div>
      )}
    </div>
  )
}
const overlay = {
  position: 'absolute',
  inset: 0,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  background: 'rgba(0,0,0,0.4)',
  backdropFilter: 'blur(3px)',
  pointerEvents: 'none'
}

const spinner = {
  width: 40,
  height: 40,
  border: '4px solid rgba(255,255,255,0.2)',
  borderTop: '4px solid white',
  borderRadius: '50%',
  animation: 'spin 1s linear infinite'
}