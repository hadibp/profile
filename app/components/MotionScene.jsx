"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import { MathUtils } from "three";
import { chapters } from "../data/story";

const routes = chapters.slice(0, -1).map(({ position: [x, , z] }, index) => {
  const [nextX, , nextZ] = chapters[index + 1].position;
  return {
    length: Math.hypot(nextX - x, nextZ - z),
    center: [(nextX + x) / 2, 0.3, (nextZ + z) / 2],
    angle: Math.atan2(z - nextZ, nextX - x),
  };
});

function Node({ index, active }) {
  const { position, color } = chapters[index];
  return (
    <group position={[position[0], 0, position[2]]}>
      <mesh position={[0, 0.21, 0]}>
        <boxGeometry args={[1.18, 0.24, 1.18]} />
        <meshStandardMaterial color="#182b47" metalness={0.5} roughness={0.48} />
      </mesh>
      <mesh position={[0, 0.35, 0]}>
        <boxGeometry args={[1.04, 0.04, 1.04]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={active ? 0.33 : 0.05} />
      </mesh>
      <group position={[0, 0.68, 0]}>
        {index === 0 && (
          <mesh rotation={[0.3, 0.2, -0.18]}>
            <boxGeometry args={[0.53, 0.72, 0.14]} />
            <meshStandardMaterial color={color} metalness={0.24} roughness={0.3} />
          </mesh>
        )}
        {index === 1 && (
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.3, 0.084, 16, 36]} />
            <meshStandardMaterial color={color} metalness={0.24} roughness={0.3} />
          </mesh>
        )}
        {index === 2 && (
          <mesh rotation={[0.12, Math.PI / 4, 0.08]}>
            <boxGeometry args={[0.57, 0.55, 0.57]} />
            <meshStandardMaterial color={color} metalness={0.24} roughness={0.3} />
          </mesh>
        )}
        {index === 3 && (
          <mesh rotation={[0.12, Math.PI / 4, 0]}>
            <octahedronGeometry args={[0.43]} />
            <meshStandardMaterial color={color} metalness={0.24} roughness={0.3} />
          </mesh>
        )}
      </group>
    </group>
  );
}

function JobMarker({ active }) {
  const marker = useRef(null);
  const [start] = useState(() => {
    const [x, y, z] = chapters[active].position;
    return [x, y + 0.43, z];
  });
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => { invalidate(); }, [active, invalidate]);

  useFrame((_, delta) => {
    const [x, y, z] = chapters[active].position;
    const point = marker.current.position;
    if (Math.abs(point.x - x) + Math.abs(point.z - z) < 0.004) {
      point.set(x, y + 0.43, z);
      return;
    }
    const step = Math.min(delta, 0.05);
    point.x = MathUtils.damp(point.x, x, 9, step);
    point.y = y + 0.43;
    point.z = MathUtils.damp(point.z, z, 9, step);
    invalidate();
  });

  return (
    <mesh ref={marker} position={start}>
      <sphereGeometry args={[0.103, 16, 12]} />
      <meshBasicMaterial color={chapters[active].color} toneMapped={false} />
    </mesh>
  );
}

function Workflow({ active }) {
  const width = useThree((state) => state.size.width);
  return (
    <group scale={Math.min(1, width / 540)}>
return (
      <mesh position={[0, -0.19, 0]}>
        <boxGeometry args={[6.15, 0.34, 5.05]} />
        <meshStandardMaterial color="#16233b" metalness={0.39} roughness={0.56} />
      </mesh>
      <gridHelper args={[5, 14, "#486994", "#2b4163"]} position={[0, -0.015, 0]} />
      {routes.map(({ length, center, angle }, index) => (
        <mesh key={index} position={center} rotation={[0, angle, 0]}>
          <boxGeometry args={[length, 0.023, 0.038]} />
          <meshStandardMaterial color={index < active ? "#8dbdff" : "#466188"} emissive="#3468d0" emissiveIntensity={index < active ? 0.8 : 0.12} />
        </mesh>
      ))}
      {chapters.map(({ name }, index) => <Node key={name} index={index} active={index === active} />)}
      <JobMarker active={active} />
    </group>
  );
}

export default function MotionScene({ active }) {
  return (
    <Canvas orthographic camera={{ position: [6, 6, 8], zoom: 62, near: 0.1, far: 60 }}
      dpr={[1, 1.5]} frameloop="demand" fallback={null}
      onCreated={({ camera }) => { camera.lookAt(0, 0.35, 0); }}>
      <ambientLight intensity={1.55} />
      <directionalLight position={[1, 5, 3]} intensity={3.4} color="#c8eaff" />
      <directionalLight position={[-4, 2, -4]} intensity={2.7} color="#476aff" />
      <Workflow active={active} />
    </Canvas>
  );
}
