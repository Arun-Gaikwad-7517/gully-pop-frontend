
import { useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
} from "@react-three/drei";
import { gsap } from "gsap";
import * as THREE from "three";

import HeroSodaCan3D from "./HeroSodaCan3D";

import orangeLabel from "../../assets/labels/orange-riot.png";
import berryLabel from "../../assets/labels/berry-bomb.png";
import limeLabel from "../../assets/labels/lime-shock.png";
import mangoLabel from "../../assets/labels/mango-mad.png";

const canConfigs = [
  {
    id: "orange",
    labelTextureUrl: orangeLabel,
    position: [-1.15, -0.45, 0.8],
    rotation: [0, 0, -0.12],
    entryOffset: [-2.4, -0.7, 0.8],
    entryRotation: [0.3, 0, -0.65],
    scale: 1.05,
    speed: 0.45,
  },
  {
    id: "berry",
    labelTextureUrl: berryLabel,
    position: [-0.75, 0.95, -0.7],
    rotation: [0, 0, 0.1],
    entryOffset: [-0.3, 2.8, -0.4],
    entryRotation: [-0.4, 0, 0.65],
    scale: 0.85,
    speed: 0.35,
  },
  {
    id: "lime",
    labelTextureUrl: limeLabel,
    position: [1.05, -0.35, 0.7],
    rotation: [0, 0, 0.12],
    entryOffset: [2.6, -0.5, 0.8],
    entryRotation: [0.3, 0, 0.65],
    scale: 1.05,
    speed: 0.5,
  },
  {
    id: "mango",
    labelTextureUrl: mangoLabel,
    position: [0.8, 1.05, -0.8],
    rotation: [0, 0, -0.1],
    entryOffset: [1.5, 2.6, -0.6],
    entryRotation: [-0.5, 0, -0.6],
    scale: 0.85,
    speed: 0.4,
  },
];

function HeroCan({ config, index }) {
  const groupRef = useRef(null);
  const floatRef = useRef(null);

  useEffect(() => {
    const group = groupRef.current;
    if (!group) return;

    const [x, y, z] = config.position;
    const [offsetX, offsetY, offsetZ] = config.entryOffset;
    const [rotX, , rotZ] = config.entryRotation;

    const timeline = gsap.timeline({
      delay: index * 0.24,
    });

    // Can flies into its final position
    timeline.to(
      group.position,
      {
        x,
        y: y + 0.12,
        z,
        duration: 0.95,
        ease: "power4.out",
      },
      0
    );

    // Can performs an individual spin
    timeline.to(
      group.rotation,
      {
        x: config.rotation[0],
        y: config.rotation[1],
        z: config.rotation[2],
        duration: 0.95,
        ease: "power3.out",
      },
      0
    );

    // Oversized arrival followed by a settling bounce
    timeline.to(
      group.scale,
      {
        x: config.scale,
        y: config.scale,
        z: config.scale,
        duration: 0.85,
        ease: "back.out(1.8)",
      },
      0
    );

    timeline.to(
      group.position,
      {
        y,
        duration: 0.3,
        ease: "elastic.out(1, 0.55)",
      },
      0.75
    );

    return () => {
      timeline.kill();
    };
  }, [config, index]);

  // Gentle movement after the entrance
  useFrame((state) => {
    if (!floatRef.current) return;

    const time = state.clock.elapsedTime;

    floatRef.current.position.y =
      Math.sin(time * 1.1 + index * 1.5) * 0.065;
  });

  const [x, y, z] = config.position;
  const [offsetX, offsetY, offsetZ] = config.entryOffset;
  const [rotX, , rotZ] = config.entryRotation;

  return (
    <group
      ref={groupRef}
      position={[
        x + offsetX,
        y + offsetY,
        z + offsetZ,
      ]}
      rotation={[
        config.rotation[0] + rotX,
        config.rotation[1] - Math.PI * 1.5,
        config.rotation[2] + rotZ,
      ]}
      scale={0.001}
    >
      <group ref={floatRef}>
        <HeroSodaCan3D
          labelTextureUrl={config.labelTextureUrl}
          rotationSpeed={config.speed}
        />
      </group>
    </group>
  );
}

function HeroCanGroup() {
  return (
    <>
      {canConfigs.map((config, index) => (
        <HeroCan
          key={config.id}
          config={config}
          index={index}
        />
      ))}
    </>
  );
}

export default function HeroSodaCanScene() {
  return (
    <div className="w-full h-full">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 8.5], fov: 36 }}
        gl={{
          antialias: true,
          alpha: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1,
        }}
      >
        <ambientLight intensity={0.3} />

        <directionalLight
          position={[4, 5, 5]}
          intensity={2}
          color="#FFF4E8"
        />

        <pointLight
          position={[-4, 1, 3]}
          intensity={1}
          color="#FFD0A0"
        />

        <pointLight
          position={[3, 0, -3]}
          intensity={1.2}
          color="#B8A5FF"
        />

        <spotLight
          position={[0, 5, 3]}
          angle={0.55}
          penumbra={1}
          intensity={2}
          color="#FFFFFF"
        />

        <Environment
          preset="studio"
          environmentIntensity={0.8}
        />

        <HeroCanGroup />

        <ContactShadows
          position={[0, -2, 0]}
          opacity={0.25}
          scale={5}
          blur={3}
          far={3}
          resolution={256}
        />
      </Canvas>
    </div>
  );
}
