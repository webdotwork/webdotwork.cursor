import React, { Suspense, useEffect, useRef } from 'react';
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const IMAGE_PATH = `${process.env.PUBLIC_URL}/images/background.jpg`;

function DisplacedPlane() {
  const meshRef = useRef(null);
  const targetRef = useRef({ x: 0, y: 0 });
  const { viewport, pointer } = useThree();

  const displacementTexture = useLoader(THREE.TextureLoader, IMAGE_PATH);
  const colorTexture = useLoader(THREE.TextureLoader, IMAGE_PATH);

  useEffect(() => {
    colorTexture.colorSpace = THREE.SRGBColorSpace;
    colorTexture.wrapS = THREE.ClampToEdgeWrapping;
    colorTexture.wrapT = THREE.ClampToEdgeWrapping;
    displacementTexture.wrapS = THREE.ClampToEdgeWrapping;
    displacementTexture.wrapT = THREE.ClampToEdgeWrapping;
  }, [colorTexture, displacementTexture]);

  useFrame(() => {
    if (!meshRef.current) {
      return;
    }

    targetRef.current.x = pointer.x * 0.18;
    targetRef.current.y = pointer.y * 0.14;

    meshRef.current.rotation.y += (targetRef.current.x - meshRef.current.rotation.y) * 0.06;
    meshRef.current.rotation.x += (-targetRef.current.y - meshRef.current.rotation.x) * 0.06;
  });

  return (
    <mesh ref={meshRef} position={[0, 0, -0.2]}>
      <planeGeometry args={[viewport.width * 1.08, viewport.height * 1.08, 220, 220]} />
      <meshStandardMaterial
        map={colorTexture}
        displacementMap={displacementTexture}
        displacementScale={0.42}
        roughness={0.82}
        metalness={0.04}
      />
    </mesh>
  );
}

/**
 * Рендерит полноэкранный 3D-фон с displacement по background.jpg.
 * @returns {JSX.Element}
 */
export default function DisplacedBackground() {
  const fallbackStyle = {
    backgroundImage: `url(${IMAGE_PATH})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
  };

  return (
    <div className="displaced-background" style={fallbackStyle}>
      <Canvas
        style={{ width: '100%', height: '100%' }}
        camera={{ position: [0, 0, 2.4], fov: 50 }}
        dpr={[1, 1.5]}
        eventPrefix="client"
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.48} />
        <directionalLight intensity={0.92} position={[1.8, 2.2, 2.2]} />
        <Suspense fallback={null}>
          <DisplacedPlane />
        </Suspense>
      </Canvas>
    </div>
  );
}
