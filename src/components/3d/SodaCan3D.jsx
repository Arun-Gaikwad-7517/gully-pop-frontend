
import { useEffect, useMemo, useRef } from "react";
import { useFrame, useLoader } from "@react-three/fiber";
import * as THREE from "three";
import gsap from "gsap";

function SodaCan3D({
  color = "#F47732",
  rotationSpeed = 1.2,
  labelTextureUrl,
  spinTrigger = 0,
}) {
  const canRef = useRef(null);
  const isSpinningRef = useRef(false);
  const spinTimelineRef = useRef(null);

  // Load selected flavour label
  const labelTexture = useLoader(
    THREE.TextureLoader,
    labelTextureUrl
  );

  labelTexture.colorSpace = THREE.SRGBColorSpace;
  labelTexture.wrapS = THREE.ClampToEdgeWrapping;
  labelTexture.wrapT = THREE.ClampToEdgeWrapping;
  labelTexture.anisotropy = 16;

  const bodyPoints = useMemo(
    () => [
      new THREE.Vector2(0, -1.25),
      new THREE.Vector2(0.52, -1.25),
      new THREE.Vector2(0.61, -1.22),
      new THREE.Vector2(0.66, -1.15),
      new THREE.Vector2(0.67, -1.08),
      new THREE.Vector2(0.67, 0.98),
      new THREE.Vector2(0.65, 1.07),
      new THREE.Vector2(0.60, 1.15),
      new THREE.Vector2(0.57, 1.19),
      new THREE.Vector2(0.57, 1.24),
      new THREE.Vector2(0, 1.24),
    ],
    []
  );

  const labelPoints = useMemo(
    () => [
      new THREE.Vector2(0, -1.245),
      new THREE.Vector2(0.525, -1.245),
      new THREE.Vector2(0.615, -1.215),
      new THREE.Vector2(0.665, -1.145),
      new THREE.Vector2(0.678, -1.075),
      new THREE.Vector2(0.678, 0.975),
      new THREE.Vector2(0.655, 1.065),
      new THREE.Vector2(0.605, 1.145),
      new THREE.Vector2(0.575, 1.185),
      new THREE.Vector2(0.575, 1.235),
      new THREE.Vector2(0, 1.235),
    ],
    []
  );

  // Curved label geometry with full UV mapping
  const labelGeometry = useMemo(() => {
    const radialSegments = 160;
    const vertices = [];
    const uvs = [];
    const indices = [];

    for (let j = 0; j < labelPoints.length; j++) {
      const radius = labelPoints[j].x;
      const y = labelPoints[j].y;

      for (let i = 0; i <= radialSegments; i++) {
        const u = i / radialSegments;
        const angle = u * Math.PI * 2;

        vertices.push(
          radius * Math.sin(angle),
          y,
          radius * Math.cos(angle)
        );

        uvs.push(u, (y + 1.245) / 2.48);
      }
    }

    for (let j = 0; j < labelPoints.length - 1; j++) {
      for (let i = 0; i < radialSegments; i++) {
        const a = j * (radialSegments + 1) + i;
        const b = a + radialSegments + 1;

        indices.push(a, b, a + 1);
        indices.push(b, b + 1, a + 1);
      }
    }

    const geometry = new THREE.BufferGeometry();

    geometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(vertices, 3)
    );

    geometry.setAttribute(
      "uv",
      new THREE.Float32BufferAttribute(uvs, 2)
    );

    geometry.setIndex(indices);
    geometry.computeVertexNormals();

    return geometry;
  }, [labelPoints]);

  // Condensation droplets
  const droplets = useMemo(
    () =>
      Array.from({ length: 65 }, (_, i) => {
        const angle = i * 2.39996;
        const y = -1.02 + ((i * 47) % 100) / 100 * 2.04;
        const size = 0.55 + ((i * 17) % 13) / 10;
        const radius = 0.684;

        return {
          id: i,
          position: [
            Math.sin(angle) * radius,
            y,
            Math.cos(angle) * radius,
          ],
          rotation: [0, angle, 0],
          scale: [
            0.009 * size,
            0.017 * size,
            0.008,
          ],
        };
      }),
    []
  );

  // Animate the actual 3D can when the parent triggers it
  useEffect(() => {
    if (!spinTrigger || !canRef.current) return;

    const can = canRef.current;

    spinTimelineRef.current?.kill();
    isSpinningRef.current = true;

    const currentRotation = can.rotation.y;

    const timeline = gsap.timeline({
      onComplete: () => {
        isSpinningRef.current = false;
        spinTimelineRef.current = null;
      },
    });

    spinTimelineRef.current = timeline;

    timeline
      .to(
        can.rotation,
        {
          y: currentRotation + Math.PI * 4,
          x: 0.16,
          z: -0.06,
          duration: 1.35,
          ease: "power2.inOut",
        },
        0
      )
      .to(
        can.position,
        {
          y: 0.15,
          duration: 0.55,
          ease: "power2.out",
        },
        0
      )
      .to(
        can.position,
        {
          y: 0,
          duration: 0.65,
          ease: "bounce.out",
        },
        0.55
      )
      .to(
        can.rotation,
        {
          x: 0,
          z: 0,
          duration: 0.35,
          ease: "power2.out",
        },
        1.35
      );

    return () => {
      timeline.kill();
      isSpinningRef.current = false;
    };
  }, [spinTrigger]);

  // Continuous slow rotation pauses while the crack animation runs
  useFrame((_, delta) => {
    if (canRef.current && !isSpinningRef.current) {
      canRef.current.rotation.y += delta * rotationSpeed;
    }
  });

  useEffect(() => {
    return () => {
      spinTimelineRef.current?.kill();
    };
  }, []);

  const aluminium = {
    color: "#C5CBD0",
    metalness: 0.95,
    roughness: 0.2,
  };

  return (
    <group ref={canRef}>
      {/* Aluminium can body */}
      <mesh castShadow receiveShadow>
        <latheGeometry args={[bodyPoints, 160]} />
        <meshPhysicalMaterial
          color={color}
          metalness={0.65}
          roughness={0.3}
          clearcoat={0.8}
          clearcoatRoughness={0.2}
        />
      </mesh>

      {/* Selected flavour's curved printed label */}
      <mesh geometry={labelGeometry} castShadow receiveShadow>
        <meshPhysicalMaterial
          map={labelTexture}
          color="#FFFFFF"
          metalness={0.12}
          roughness={0.36}
          clearcoat={0.75}
          clearcoatRoughness={0.25}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Condensation droplets */}
      {droplets.map((drop) => (
        <group
          key={drop.id}
          position={drop.position}
          rotation={drop.rotation}
          scale={drop.scale}
        >
          <mesh>
            <sphereGeometry args={[1, 20, 16]} />
            <meshPhysicalMaterial
              color="#EAF8FF"
              roughness={0.04}
              metalness={0}
              transmission={0.35}
              thickness={0.15}
              ior={1.33}
              clearcoat={1}
              clearcoatRoughness={0.02}
              transparent
              opacity={0.8}
            />
          </mesh>

          <mesh
            position={[-0.22, 0.32, 0.82]}
            scale={[0.16, 0.24, 0.08]}
          >
            <sphereGeometry args={[0.35, 12, 12]} />
            <meshBasicMaterial
              color="#FFFFFF"
              transparent
              opacity={0.65}
            />
          </mesh>
        </group>
      ))}

      {/* Top aluminium lid */}
      <mesh position={[0, 1.215, 0]}>
        <cylinderGeometry args={[0.565, 0.565, 0.025, 128]} />
        <meshStandardMaterial {...aluminium} />
      </mesh>

      {/* Recessed top surface */}
      <mesh position={[0, 1.231, 0]}>
        <cylinderGeometry args={[0.49, 0.49, 0.008, 128]} />
        <meshStandardMaterial
          color="#AEB5BB"
          metalness={0.95}
          roughness={0.3}
        />
      </mesh>

      {/* Top rolled rim */}
      <mesh
        position={[0, 1.195, 0]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <torusGeometry args={[0.585, 0.035, 24, 128]} />
        <meshStandardMaterial
          color="#E0E4E7"
          metalness={1}
          roughness={0.17}
        />
      </mesh>

      {/* Inner lid groove */}
      <mesh
        position={[0, 1.238, 0]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <torusGeometry args={[0.43, 0.008, 12, 96]} />
        <meshStandardMaterial
          color="#858D94"
          metalness={0.95}
          roughness={0.25}
        />
      </mesh>

      {/* Pull-tab base */}
      <mesh position={[0, 1.24, 0.02]}>
        <cylinderGeometry args={[0.105, 0.105, 0.008, 48]} />
        <meshStandardMaterial
          color="#AAB1B7"
          metalness={1}
          roughness={0.22}
        />
      </mesh>

      {/* Pull tab */}
      <mesh
        position={[0, 1.249, 0.045]}
        rotation={[Math.PI / 2, 0, 0]}
        scale={[1.25, 0.72, 0.35]}
      >
        <torusGeometry args={[0.075, 0.012, 16, 64]} />
        <meshStandardMaterial
          color="#737B82"
          metalness={1}
          roughness={0.2}
        />
      </mesh>

      {/* Pull-tab opening */}
      <mesh position={[0, 1.245, -0.11]}>
        <cylinderGeometry args={[0.07, 0.07, 0.006, 48]} />
        <meshStandardMaterial
          color="#747D84"
          metalness={0.95}
          roughness={0.35}
        />
      </mesh>

      {/* Bottom aluminium base */}
      <mesh position={[0, -1.225, 0]}>
        <cylinderGeometry args={[0.54, 0.54, 0.025, 128]} />
        <meshStandardMaterial
          color="#929BA2"
          metalness={0.95}
          roughness={0.25}
        />
      </mesh>

      {/* Bottom rolled rim */}
      <mesh
        position={[0, -1.205, 0]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <torusGeometry args={[0.625, 0.032, 24, 128]} />
        <meshStandardMaterial
          color="#D5D9DD"
          metalness={1}
          roughness={0.18}
        />
      </mesh>

      {/* Bottom recessed groove */}
      <mesh
        position={[0, -1.245, 0]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <torusGeometry args={[0.40, 0.012, 12, 96]} />
        <meshStandardMaterial
          color="#555E65"
          metalness={0.95}
          roughness={0.3}
        />
      </mesh>
    </group>
  );
}

export default SodaCan3D;
