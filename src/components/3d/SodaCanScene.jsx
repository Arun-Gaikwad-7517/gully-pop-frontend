
import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
} from "@react-three/drei";

import SodaCan3D from "./SodaCan3D";

function SodaCanScene({
  color = "#F47732",
  rotationSpeed = 1.2,
  labelTextureUrl,
  spinTrigger = 0,
}) {
  if (!labelTextureUrl) {
    console.error(
      "SodaCanScene: labelTextureUrl is missing."
    );

    return (
      <div className="flex h-full w-full items-center justify-center">
        <p className="text-sm text-white">
          Can label unavailable
        </p>
      </div>
    );
  }

  return (
    <div className="h-full w-full">
      <Canvas
        shadows
        dpr={[1, 1.75]}
        camera={{
          position: [0, 0, 5.2],
          fov: 34,
        }}
        gl={{
          antialias: true,
          alpha: true,
        }}
      >
        <Environment preset="studio" />

        {/* Soft studio lighting */}
        <ambientLight intensity={0.3} />

        <directionalLight
          position={[4, 5, 5]}
          intensity={1.4}
          castShadow
        />

        <pointLight
          position={[-4, 1, 3]}
          intensity={0.8}
          color="#FFFFFF"
        />

        <pointLight
          position={[2, 2, 4]}
          intensity={0.7}
          color="#FFF1DF"
        />

        <pointLight
          position={[-3, -2, -2]}
          intensity={0.5}
          color="#DCE8FF"
        />

        {/* 3D Soda Can */}
        <Suspense fallback={null}>
          <SodaCan3D
            color={color}
            rotationSpeed={rotationSpeed}
            labelTextureUrl={labelTextureUrl}
            spinTrigger={spinTrigger}
          />
        </Suspense>

        {/* Ground shadow */}
        <ContactShadows
          position={[0, -1.45, 0]}
          opacity={0.4}
          scale={4}
          blur={2.5}
          far={3}
          resolution={256}
        />
      </Canvas>
    </div>
  );
}

export default SodaCanScene;
