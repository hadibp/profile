"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { MathUtils } from "three";

const copper = "#ffc389";
const teal = "#73dfca";
const stations = [[-2, -1.3], [2, -1.3], [-2, 1.3], [2, 1.3]];
const traces = [-1.38, -1.03, -0.68, 0.68, 1.03, 1.38];

function Layer({ position, size, color, metalness = 0.28 }) {
  return (
    <mesh position={position}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} metalness={metalness} roughness={0.43} />
    </mesh>
  );
}

function CircuitBoard() {
  return (
    <group>
      <Layer size={[4.2, .19, 3.1]} color="#275a51" />
      <Layer position={[0, .115, 0]} size={[3.92, .045, 2.82]} color="#173f38" />
      <Layer position={[0, .23, 0]} size={[1.04, .23, 1.03]} color="#0c1c21" />
      <Layer position={[0, .36, 0]} size={[.81, .045, .80]} color={copper} metalness={.7} />
      {traces.map((x) => (
        <group key={x}>
          <Layer position={[x, .15, 0]} size={[.035, .018, 2.52]} color={copper} />
          <Layer position={[x, .18, Math.sign(x) * .82]} size={[.17, .09, .33]} color="#8fe6cd" />
        </group>
      ))}
      {Array.from({ length: 10 }, (_, index) => (
        <Layer key={index} position={[(index - 4.5) * .29, .15, 1.42]} size={[.15, .035, .13]} color={copper} />
      ))}
    </group>
  );
}

function Workstation({ x, z }) {
  return (
    <group position={[x, 0, z]}>
      <Layer position={[0, .08, 0]} size={[.95, .16, .75]} color="#315c55" />
      <Layer position={[0, .3, 0]} size={[.13, .33, .13]} color={copper} />
      <Layer position={[0, .57, 0]} size={[.75, .43, .13]} color="#1c3037" />
      <Layer position={[0, .58, .077]} size={[.63, .29, .024]} color={teal} />
    </group>
  );
}

function GoalphinScene() {
  return (
    <>
      <Layer position={[0, -.14, 0]} size={[4.45, .19, 2.7]} color="#294a48" />
      <group position={[-.48, 0, -.37]}>
        <Layer position={[0, .65, 0]} size={[2.55, 1.43, .17]} color="#152c31" />
        <Layer position={[0, .67, .1]} size={[2.26, 1.16, .04]} color="#6ccabb" />
        {[-.24, 0, .24].map((y) => (
          <Layer key={y} position={[.19, .66 + y, .13]} size={[1.32, .09, .02]} color="#24675c" />
        ))}
      </group>
      <group position={[1.38, .14, .42]} rotation={[0, -.25, 0]}>
        <Layer position={[0, .49, 0]} size={[.65, 1.15, .15]} color="#152c31" />
        <Layer position={[0, .49, .086]} size={[.51, .94, .025]} color={teal} />
      </group>
    </>
  );
}

function FugipieScene() {
  return (
    <>
      <Layer position={[0, -.14, 0]} size={[4.6, .19, 2.7]} color="#443852" />
      {[-1.37, 0, 1.37].map((x, index) => (
        <group key={x} position={[x, .02, index === 1 ? -.45 : .25]}>
          <Layer size={[1.23, .13, 1.08]} color="#634970" />
          <Layer position={[0, .45, 0]} size={[1.08, .81, .15]} color="#282037" />
          <Layer position={[0, .45, .085]} size={[.93, .64, .03]} color={index === 1 ? copper : "#d2abfa"} />
          <Layer position={[0, .53, .108]} size={[.61, .075, .02]} color="#614b70" />
          <Layer position={[-.12, .38, .108]} size={[.37, .075, .02]} color="#614b70" />
        </group>
      ))}
    </>
  );
}

function ForteLogicScene() {
  return (
    <>
      <Layer position={[0, -.14, 0]} size={[3.9, .19, 2.7]} color="#284558" />
      {[-.78, .78].map((x, index) => (
        <group key={x} position={[x, .69, index * .38 - .24]} rotation={[0, (index - .5) * .36, 0]}>
          <Layer size={[.8, 1.48, .17]} color="#182730" />
          <Layer position={[0, .02, .092]} size={[.66, 1.22, .035]} color={index ? "#8bd3fa" : "#9dd6ae"} />
          {[-.34, 0, .34].map((y) => <Layer key={y} position={[0, y, .119]} size={[.42, .16, .02]} color="#34566f" />)}
        </group>
      ))}
    </>
  );
}

function RiskcovryScene() {
  return (
    <>
      <Layer position={[0, -.14, 0]} size={[4.45, .19, 2.75]} color="#2f385d" />
      {[-1.4, 0, 1.4].map((x, index) => (
        <group key={x} position={[x, 0, -.22]}>
          <Layer position={[0, .24, 0]} size={[.86, .45, .8]} color="#465783" />
          <Layer position={[0, .52, 0]} size={[.86, .11, .8]} color={index === 1 ? copper : "#a9bdff"} />
          <Layer position={[0, .64, 0]} size={[.56, .14, .56]} color="#263353" />
          <Layer position={[0, .01, .65]} size={[.052, .035, 1.18]} color="#b8c6ff" />
        </group>
      ))}
      <Layer position={[0, .012, 1.2]} size={[3.05, .035, .055]} color="#b8c6ff" />
    </>
  );
}

function focusScale(time, chapter) {
  return 1 - MathUtils.smoothstep(Math.abs(time - chapter), .15, .88);
}

function World({ progress, subscribe }) {
  const board = useRef(null);
  const community = useRef(null);
  const goalphin = useRef(null);
  const fugipie = useRef(null);
  const fortelogic = useRef(null);
  const riskcovry = useRef(null);
  const invalidate = useThree((state) => state.invalidate);
  const width = useThree((state) => state.size.width);
  useEffect(() => subscribe(invalidate), [subscribe, invalidate]);

  useFrame(({ camera }) => {
    const time = progress.current;
    for (const [index, node] of [board.current, community.current, goalphin.current, fugipie.current, fortelogic.current, riskcovry.current].entries()) {
      const scale = focusScale(time, index);
      node.visible = scale > .003;
      node.scale.setScalar(scale);
      node.rotation.y = -.22 + (time - index) * .44;
    }
    const cameraShift = Math.min(time, 3);
    camera.position.set(5.2 - cameraShift * 1.1, 4.8 + cameraShift * .31, 7.2 + cameraShift * .48);
    camera.lookAt(0, .16, 0);
  });

  return (
    <>
      <ambientLight intensity={1.65} />
      <directionalLight position={[2, 6, 4]} intensity={3.2} color="#ffe4cf" />
      <directionalLight position={[-4, 2, -3]} intensity={2.1} color="#73dfca" />
      <group scale={Math.min(1, width / 470)}>
        <group ref={board}><CircuitBoard /></group>
        <group ref={community}>
          <Layer position={[0, -.12, 0]} size={[5.34, .16, 3.6]} color="#243d3e" />
          {stations.map(([x, z]) => <Workstation key={x + "/" + z} x={x} z={z} />)}
          {[-1.3, 1.3].map((z) => <Layer key={z} position={[0, -.025, z]} size={[4.3, .024, .045]} color={teal} />)}
          <Layer position={[0, -.025, 0]} size={[.045, .024, 2.62]} color={teal} />
        </group>
        <group ref={goalphin}><GoalphinScene /></group>
        <group ref={fugipie}><FugipieScene /></group>
        <group ref={fortelogic}><ForteLogicScene /></group>
        <group ref={riskcovry}><RiskcovryScene /></group>
      </group>
    </>
  );
}

export default function JourneyWorld({ progress, subscribe }) {
  return (
    <Canvas orthographic camera={{ position: [5.2, 4.8, 7.2], zoom: 82, near: .1, far: 40 }}
      dpr={[1, 1.5]} frameloop="demand" fallback={null}>
      <World progress={progress} subscribe={subscribe} />
    </Canvas>
  );
}
