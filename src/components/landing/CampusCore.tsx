"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

export function CampusCore() {
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const ringC = useRef<THREE.Mesh>(null);

  const nodes = useMemo(
    () =>
      Array.from({ length: 14 }, (_, index) => {
        const angle = (index / 14) * Math.PI * 2;
        const radius = 2.0 + (index % 3) * 0.22;
        return {
          position: new THREE.Vector3(
            Math.cos(angle) * radius,
            Math.sin(angle * 1.6) * 0.2,
            Math.sin(angle) * radius
          ),
          scale: 0.03 + (index % 4) * 0.006,
          color: index % 2 ? "#D9A441" : "#2DD4BF",
        };
      }),
    []
  );

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime();
    if (group.current) {
      group.current.rotation.y = time * 0.16;
      group.current.rotation.x = Math.sin(time * 0.3) * 0.06;
    }
    if (core.current) {
      core.current.rotation.x = time * 0.28;
      core.current.rotation.y = time * 0.42;
    }
    if (ringA.current) ringA.current.rotation.z = time * 0.3;
    if (ringB.current) ringB.current.rotation.x = Math.PI / 2 + time * 0.22;
    if (ringC.current) ringC.current.rotation.y = Math.PI / 2 - time * 0.26;
  });

  return (
    <group ref={group} scale={0.85}>
      <mesh ref={core}>
        <icosahedronGeometry args={[0.85, 2]} />
        <meshStandardMaterial
          color="#D9A441"
          emissive="#F5C76A"
          emissiveIntensity={0.45}
          roughness={0.2}
          metalness={0.55}
        />
      </mesh>
      <mesh scale={1.04}>
        <icosahedronGeometry args={[0.85, 1]} />
        <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.16} />
      </mesh>
      <mesh ref={ringA} rotation={[Math.PI / 2, 0, 0]} renderOrder={2}>
        <torusGeometry args={[1.45, 0.014, 32, 220]} />
        <meshBasicMaterial color="#2DD4BF" transparent opacity={0.9} depthWrite={false} />
      </mesh>
      <mesh ref={ringB} rotation={[Math.PI / 2, 0.5, 0.1]} renderOrder={2}>
        <torusGeometry args={[1.72, 0.011, 32, 220]} />
        <meshBasicMaterial color="#4F46E5" transparent opacity={0.75} depthWrite={false} />
      </mesh>
      <mesh ref={ringC} rotation={[0.16, Math.PI / 2, 0.16]} renderOrder={2}>
        <torusGeometry args={[1.82, 0.009, 32, 220]} />
        <meshBasicMaterial color="#F59E0B" transparent opacity={0.6} depthWrite={false} />
      </mesh>
      {nodes.map((node, index) => (
        <mesh key={index} position={node.position} scale={node.scale} renderOrder={1}>
          <sphereGeometry args={[1, 14, 14]} />
          <meshBasicMaterial color={node.color} transparent opacity={0.88} />
        </mesh>
      ))}
    </group>
  );
}
