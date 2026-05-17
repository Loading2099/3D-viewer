import { useEffect, useState } from 'react'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader'

export default function Model({ url }) {
  const [scene, setScene] = useState(null)

  useEffect(() => {
    if (!url) return

    const loader = new GLTFLoader()

    loader.load(
      url,
      (gltf) => {
        setScene(gltf.scene)
      },
      undefined,
      (error) => {
        console.error('GLB load error:', error)
      }
    )
  }, [url])

  if (!scene) return null

  return <primitive object={scene} />
}