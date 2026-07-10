"use client";

import React, { useRef, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Center, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

interface Watch3DProps {
  strapColor: string;
  activeStep?: number;
}

// Math easeOutBack formula for dynamic page loading bounce entry
function easeOutBack(x: number): number {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}

// Procedural Watch Model Component
function WatchModel({ strapColor, activeStep }: Watch3DProps) {
  const groupRef = useRef<THREE.Group>(null);
  const strapMaterialRef = useRef<THREE.MeshStandardMaterial>(null);
  const dialMaterialRef = useRef<THREE.MeshStandardMaterial>(null);
  const targetRotation = useRef({ x: 0, y: 0 });

  // Page-load animation timeline trackers
  const introTime = useRef(0);
  const introFinished = useRef(false);

  // Monitor mouse coordinates for parallax tilt when idle
  useEffect(() => {
    if (activeStep !== undefined) return;
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize cursor coordinate to [-0.5, 0.5] range
      const normX = (e.clientX / window.innerWidth) - 0.5;
      const normY = (e.clientY / window.innerHeight) - 0.5;
      targetRotation.current.x = -normY * 0.3; // Tilt max 0.15 rad on X/Y
      targetRotation.current.y = normX * 0.3;
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [activeStep]);

  // Vector trackers for camera transitions
  const currentCameraPos = useRef(new THREE.Vector3(2.2, 1.6, 3.2));
  const currentLookAt = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    // 1. Mount / Page Load Entrance Animation (easeOutBack scale & rise)
    if (!introFinished.current) {
      introTime.current += delta * 0.95; // completes entry over ~1.05s
      if (introTime.current >= 1) {
        introTime.current = 1;
        introFinished.current = true;
      }
      const progress = easeOutBack(introTime.current);
      groupRef.current.scale.setScalar(progress);
      groupRef.current.position.y = -1.2 + progress * 1.2; // slide up from -1.2 to 0
    }

    // 2. Camera Positioning & LookAt Targets based on Active Step
    let targetCamX = 2.2;
    let targetCamY = 1.6;
    let targetCamZ = 3.2;
    const lookTarget = new THREE.Vector3(0, 0, 0);

    let targetRotX = 0;
    let targetRotY = 0;
    let targetRotZ = 0;
    let targetDialOpacity = 1.0;

    if (activeStep === undefined) {
      // Gentle floating animation + mouse parallax (NO 360 spin)
      const elapsed = state.clock.getElapsedTime();
      const idleY = Math.sin(elapsed * 0.5) * 0.15;
      const idleX = Math.cos(elapsed * 0.3) * 0.05;

      // Only add cursor tilt if intro entrance is complete
      const cursorX = introFinished.current ? targetRotation.current.x : 0;
      const cursorY = introFinished.current ? targetRotation.current.y : 0;

      targetRotX = cursorX + idleX;
      targetRotY = cursorY + idleY;
    } else {
      // Craftsmanship mode: lock rotation and shift focus dynamically
      if (activeStep === 1) {
        // Crown focus (moderate angle, keep watch mostly in frame)
        targetCamX = 2.4;
        targetCamY = 0.6;
        targetCamZ = 2.8;
        lookTarget.set(0.2, 0, 0);
        targetRotX = 0.1;
        targetRotY = 0.6;
        targetRotZ = 0;
      } else if (activeStep === 2) {
        // Glass Focus (forward tilt to capture sapphire light reflection)
        targetCamX = 1.6;
        targetCamY = 1.8;
        targetCamZ = 2.8;
        lookTarget.set(0, 0, 0);
        targetRotX = 0.55;
        targetRotY = 0.2;
        targetRotZ = -0.1;
      } else if (activeStep === 3) {
        // Movement Focus (zoom in slightly but stay within bounds)
        targetCamX = 0.6;
        targetCamY = 0.6;
        targetCamZ = 3.2;
        lookTarget.set(0, 0, 0);
        targetRotX = 0.1;
        targetRotY = 0.2;
        targetRotZ = 0;
        targetDialOpacity = 0.05;
      }
    }

    // Lerp camera position
    const targetCamPos = new THREE.Vector3(targetCamX, targetCamY, targetCamZ);
    currentCameraPos.current.lerp(targetCamPos, 0.06);
    state.camera.position.copy(currentCameraPos.current);

    // Lerp camera lookAt focus coordinate
    currentLookAt.current.lerp(lookTarget, 0.06);
    state.camera.lookAt(currentLookAt.current);

    // Lerp watch rotation
    if (groupRef.current) {
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.06);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.06);
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, targetRotZ, 0.06);
    }

    // Lerp dial plate opacity
    if (dialMaterialRef.current) {
      dialMaterialRef.current.opacity = THREE.MathUtils.lerp(dialMaterialRef.current.opacity, targetDialOpacity, 0.06);
    }

    // Lerp leather strap color
    if (strapMaterialRef.current) {
      const parsedColor = new THREE.Color(strapColor);
      strapMaterialRef.current.color.lerp(parsedColor, 0.08);
    }
  });

  return (
    <group ref={groupRef}>
      {/* 1. LUGS (Solid metallic strap connectors) */}
      <mesh position={[-0.45, 1.2, 0]}>
        <boxGeometry args={[0.12, 0.55, 0.15]} />
        <meshStandardMaterial color="#c9a86a" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0.45, 1.2, 0]}>
        <boxGeometry args={[0.12, 0.55, 0.15]} />
        <meshStandardMaterial color="#c9a86a" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[-0.45, -1.2, 0]}>
        <boxGeometry args={[0.12, 0.55, 0.15]} />
        <meshStandardMaterial color="#c9a86a" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0.45, -1.2, 0]}>
        <boxGeometry args={[0.12, 0.55, 0.15]} />
        <meshStandardMaterial color="#c9a86a" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* 2. LEATHER STRAPS */}
      <mesh position={[0, 1.45, -0.06]}>
        <boxGeometry args={[0.72, 1.1, 0.08]} />
        <meshStandardMaterial
          ref={strapMaterialRef}
          color="#3c261b"
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>
      <mesh position={[0, -1.45, -0.06]}>
        <boxGeometry args={[0.72, 1.1, 0.08]} />
        <meshStandardMaterial
          color={strapColor}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* 3. CASE BODY (Cylinder with low roughness and high metalness) */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.2, 1.2, 0.20, 64]} />
        <meshStandardMaterial color="#c9a86a" metalness={0.85} roughness={0.2} />
      </mesh>

      {/* 4. BEZEL RING (Torus laid flat in X-Y plane to round outer edges) */}
      <mesh position={[0, 0, 0.15]}>
        <torusGeometry args={[1.12, 0.07, 16, 64]} />
        <meshStandardMaterial color="#c9a86a" metalness={0.9} roughness={0.15} />
      </mesh>

      {/* 5. CROWN (Winding button on the right side) */}
      <mesh position={[1.25, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.12, 0.12, 0.22, 24]} />
        <meshStandardMaterial color="#c9a86a" metalness={0.95} roughness={0.1} />
      </mesh>

      {/* 6. INTERNAL MECHANICAL COG GEARS (Visible under transparency) */}
      <group position={[0, 0, 0.05]} visible={activeStep === 3}>
        {/* Large golden cog */}
        <mesh rotation={[Math.PI / 2, 0, 0.4]}>
          <cylinderGeometry args={[0.65, 0.65, 0.04, 32]} />
          <meshStandardMaterial color="#c9a86a" metalness={0.95} roughness={0.15} />
        </mesh>
        {/* Silver drive gear */}
        <mesh position={[-0.4, 0.3, 0.04]} rotation={[Math.PI / 2, 0, 1.2]}>
          <cylinderGeometry args={[0.35, 0.35, 0.03, 24]} />
          <meshStandardMaterial color="#d4d4d4" metalness={0.9} roughness={0.1} />
        </mesh>
        {/* Copper balance wheel */}
        <mesh position={[0.4, -0.4, 0.02]} rotation={[Math.PI / 2, 0, -0.8]}>
          <cylinderGeometry args={[0.4, 0.4, 0.03, 24]} />
          <meshStandardMaterial color="#b87a63" metalness={0.92} roughness={0.2} />
        </mesh>
      </group>

      {/* 7. DIAL FACE (Opaque except when activeStep === 3; depthWrite=true hides gears) */}
      <mesh position={[0, 0, 0.14]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.05, 1.05, 0.02, 64]} />
        <meshStandardMaterial
          ref={dialMaterialRef}
          color="#0f0f0f"
          roughness={0.65}
          metalness={0.15}
          transparent={true}
          depthWrite={true}
          opacity={1.0}
        />
      </mesh>

      {/* 8. DIAL LINE NOTCH MARKERS (Radially arranged thin boxes) */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * Math.PI) / 6;
        const radius = 0.88;
        const x = Math.sin(angle) * radius;
        const y = Math.cos(angle) * radius;
        const isMajor = i % 3 === 0;

        return (
          <mesh
            key={i}
            position={[x, y, 0.155]}
            rotation={[0, 0, -angle]}
          >
            <boxGeometry args={[isMajor ? 0.03 : 0.015, isMajor ? 0.11 : 0.07, 0.01]} />
            <meshStandardMaterial color="#e8d3a7" metalness={0.9} roughness={0.15} />
          </mesh>
        );
      })}

      {/* 9. WATCH HANDS (Cast shadows onto dial face) */}
      {/* Hour Hand */}
      <group position={[0, 0, 0.16]} rotation={[0, 0, (10 * Math.PI) / 6]}>
        <mesh position={[0, 0.24, 0]} castShadow>
          <boxGeometry args={[0.05, 0.48, 0.015]} />
          <meshStandardMaterial color="#e8d3a7" metalness={0.95} roughness={0.1} />
        </mesh>
      </group>
      
      {/* Minute Hand */}
      <group position={[0, 0, 0.165]} rotation={[0, 0, (2 * Math.PI) / 6]}>
        <mesh position={[0, 0.36, 0]} castShadow>
          <boxGeometry args={[0.03, 0.72, 0.015]} />
          <meshStandardMaterial color="#e8d3a7" metalness={0.95} roughness={0.1} />
        </mesh>
      </group>

      {/* Sweep Second Hand */}
      <group position={[0, 0, 0.17]} rotation={[0, 0, (4.5 * Math.PI) / 6]}>
        <mesh position={[0, 0.42, 0]} castShadow>
          <boxGeometry args={[0.01, 0.84, 0.01]} />
          <meshStandardMaterial color="#c9a86a" metalness={0.9} roughness={0.1} />
        </mesh>
      </group>

      {/* Pivot Cover Pin */}
      <mesh position={[0, 0, 0.175]}>
        <cylinderGeometry args={[0.07, 0.07, 0.03, 16]} />
        <meshStandardMaterial color="#c9a86a" metalness={0.95} roughness={0.1} />
      </mesh>

      {/* 10. SAPPHIRE CRYSTAL COVER (Thin refractive glare glass) */}
      <mesh position={[0, 0, 0.18]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.05, 1.05, 0.01, 32]} />
        <meshPhysicalMaterial
          transparent
          opacity={0.15}
          roughness={0.01}
          transmission={0.95}
          ior={1.48}
          color="#d9e7ff"
        />
      </mesh>
    </group>
  );
}

export default function Watch3D({ strapColor, activeStep }: Watch3DProps) {
  return (
    <div className="w-full h-full canvas-container flex items-center justify-center">
      <Canvas
        camera={{ position: [2.2, 1.6, 3.2], fov: 38 }}
        shadows
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        {/* Professional Cinematic Three-Point Lighting */}
        
        {/* 1. Strong directional key light (upper-front-left) */}
        <directionalLight
          position={[4, 5, 3]}
          intensity={2.5}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          shadow-bias={-0.0001}
        />

        {/* 2. Opposite fill light (cool tone, no shadows to soften contrast) */}
        <directionalLight
          position={[-3, 1, -2]}
          intensity={0.4}
          color="#8899aa"
        />

        {/* 3. Rim/Back light (warm gold tone to separate watch from black space) */}
        <directionalLight
          position={[0, 3, -4]}
          intensity={1.0}
          color="#c9a86a"
        />

        {/* Soft ground shadows beneath the watch model */}
        <ContactShadows
          position={[0, -1.35, 0]}
          opacity={0.4}
          scale={4.5}
          blur={2.0}
          far={1.2}
        />

        <Center>
          <WatchModel strapColor={strapColor} activeStep={activeStep} />
        </Center>
      </Canvas>
    </div>
  );
}
