
import { useMemo, useRef } from "react";
import { useFrame, useLoader } from "@react-three/fiber";
import * as THREE from "three";

function HeroSodaCan3D({
  color = "#B8B8B8",
  rotationSpeed = 0.4,
  labelTextureUrl,
}) {
  const canRef = useRef(null);

  const labelTexture = useLoader(
    THREE.TextureLoader,
    labelTextureUrl
  );

  labelTexture.colorSpace = THREE.SRGBColorSpace;
  labelTexture.wrapS = THREE.ClampToEdgeWrapping;
  labelTexture.wrapT = THREE.ClampToEdgeWrapping;
  labelTexture.anisotropy = 16;

  // Actual aluminium can profile
  const bodyPoints = useMemo(
    () => [
      new THREE.Vector2(0, -1.25),
      new THREE.Vector2(0.49, -1.25),
      new THREE.Vector2(0.56, -1.23),
      new THREE.Vector2(0.62, -1.18),
      new THREE.Vector2(0.66, -1.10),
      new THREE.Vector2(0.67, -1.02),
      new THREE.Vector2(0.67, 0.96),
      new THREE.Vector2(0.65, 1.04),
      new THREE.Vector2(0.60, 1.12),
      new THREE.Vector2(0.55, 1.17),
      new THREE.Vector2(0.55, 1.22),
      new THREE.Vector2(0, 1.22),
    ],
    []
  );

  // Label follows the actual can profile
  const labelPoints = useMemo(
    () => [
      // Bottom label edge
      new THREE.Vector2(0, -1.145),
      new THREE.Vector2(0.638, -1.145),

      // Bottom shoulder
      new THREE.Vector2(0.66, -1.10),
      new THREE.Vector2(0.67, -1.02),

      // Straight body
      new THREE.Vector2(0.67, 0.96),

      // Complete curved top shoulder
      new THREE.Vector2(0.65, 1.04),
      new THREE.Vector2(0.60, 1.12),
      new THREE.Vector2(0.55, 1.17),

      // Extend label close to the top rolled rim
      new THREE.Vector2(0.55, 1.205),

      // Close the curved surface
      new THREE.Vector2(0, 1.205),
    ],
    []
  );

  // Generate curved cylindrical label
  const labelGeometry = useMemo(() => {
    const segments = 256;

    const vertices = [];
    const uvs = [];
    const indices = [];

    const minY = labelPoints[0].y;
    const maxY = labelPoints[labelPoints.length - 1].y;

    for (let j = 0; j < labelPoints.length; j++) {
      const radius = labelPoints[j].x + 0.003;
      const y = labelPoints[j].y;

      for (let i = 0; i <= segments; i++) {
        const u = i / segments;
        const angle = u * Math.PI * 2;

        vertices.push(
          radius * Math.sin(angle),
          y,
          radius * Math.cos(angle)
        );

        uvs.push(
          u,
          (y - minY) / (maxY - minY)
        );
      }
    }

    for (let j = 0; j < labelPoints.length - 1; j++) {
      for (let i = 0; i < segments; i++) {
        const a = j * (segments + 1) + i;
        const b = a + segments + 1;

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

  // Continuous rotation
  useFrame((_, delta) => {
    if (canRef.current) {
      canRef.current.rotation.y += delta * rotationSpeed;
    }
  });

  return (
    <group ref={canRef}>
      {/* Aluminium can body */}
      <mesh castShadow receiveShadow>
        <latheGeometry args={[bodyPoints, 256]} />

        <meshPhysicalMaterial
          color={color}
          metalness={0.85}
          roughness={0.27}
          clearcoat={0.3}
          clearcoatRoughness={0.25}
          envMapIntensity={1.1}
        />
      </mesh>

      {/* Curved printed label */}
      <mesh geometry={labelGeometry} renderOrder={1}>
        <meshPhysicalMaterial
          map={labelTexture}
          color="#FFFFFF"
          metalness={0.08}
          roughness={0.4}
          clearcoat={0.3}
          clearcoatRoughness={0.3}
          envMapIntensity={0.7}
          side={THREE.DoubleSide}
          polygonOffset
          polygonOffsetFactor={-1}
          polygonOffsetUnits={-1}
        />
      </mesh>

      {/* Top aluminium lid */}
      <mesh position={[0, 1.215, 0]}>
        <cylinderGeometry args={[0.55, 0.55, 0.025, 128]} />
        <meshStandardMaterial
          color="#B8C0C3"
          metalness={0.9}
          roughness={0.25}
          envMapIntensity={1.2}
        />
      </mesh>

      {/* Lid centre */}
      <mesh position={[0, 1.231, 0]}>
        <cylinderGeometry args={[0.46, 0.46, 0.008, 128]} />
        <meshStandardMaterial
          color="#8E989D"
          metalness={0.85}
          roughness={0.32}
        />
      </mesh>

      {/* Rolled top aluminium rim */}
      <mesh
        position={[0, 1.195, 0]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <torusGeometry args={[0.565, 0.028, 24, 128]} />
        <meshStandardMaterial
          color="#D5DADD"
          metalness={0.95}
          roughness={0.2}
        />
      </mesh>

      {/* Pull tab */}
      <mesh
        position={[0, 1.245, 0.035]}
        rotation={[Math.PI / 2, 0, 0]}
        scale={[1.2, 0.7, 0.3]}
      >
        <torusGeometry args={[0.075, 0.012, 16, 64]} />
        <meshStandardMaterial
          color="#DCE1E3"
          metalness={0.95}
          roughness={0.2}
        />
      </mesh>

      {/* Pull tab centre */}
      <mesh position={[0, 1.239, -0.1]}>
        <cylinderGeometry args={[0.065, 0.065, 0.008, 48]} />
        <meshStandardMaterial
          color="#50595E"
          metalness={0.45}
          roughness={0.65}
        />
      </mesh>

      {/* Bottom aluminium base */}
      <mesh position={[0, -1.225, 0]}>
        <cylinderGeometry args={[0.53, 0.53, 0.025, 128]} />
        <meshStandardMaterial
          color="#929CA1"
          metalness={0.9}
          roughness={0.28}
        />
      </mesh>

      {/* Bottom rolled aluminium edge */}
      <mesh
        position={[0, -1.205, 0]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <torusGeometry args={[0.61, 0.025, 24, 128]} />
        <meshStandardMaterial
          color="#D1D7DA"
          metalness={0.95}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
}

export default HeroSodaCan3D;
