"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { lampTurn } from "./lampTurn";

export type LampLook = { shape: number; colour: string; metal: boolean; on: boolean; explode: number };

const GROUND = "#101218";

/** The outline of each shade, bottom to top, spun around the stem. */
function shadeGeometry(shape: number) {
  const points: THREE.Vector2[] = [];
  if (shape === 0) for (let i = 0; i <= 32; i++) points.push(new THREE.Vector2(Math.cos((i / 32) * Math.PI * 0.485) * 0.72, Math.sin((i / 32) * Math.PI * 0.5) * 0.56));
  if (shape === 1) points.push(new THREE.Vector2(0.76, 0), new THREE.Vector2(0.75, 0.02), new THREE.Vector2(0.18, 0.66), new THREE.Vector2(0.03, 0.68));
  if (shape === 2) for (let i = 0; i <= 40; i++) {
    const a = -Math.PI * 0.42 + (i / 40) * Math.PI * 0.91;
    points.push(new THREE.Vector2(Math.cos(a) * 0.5, Math.sin(a) * 0.5 + 0.28));
  }
  return new THREE.LatheGeometry(points, 96);
}

function Reflections() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const generator = new THREE.PMREMGenerator(gl);
    const target = generator.fromScene(new RoomEnvironment(), 0.04);
    const previous = scene.environment;
    Object.assign(scene, { environment: target.texture, environmentIntensity: 0.28 });
    return () => {
      Object.assign(scene, { environment: previous });
      target.dispose();
      generator.dispose();
    };
  }, [gl, scene]);
  return null;
}

function Model({ look, still }: { look: LampLook; still: boolean }) {
  const group = useRef<THREE.Group>(null);
  const shade = useRef<THREE.Mesh>(null);
  const stem = useRef<THREE.Mesh>(null);
  const bulb = useRef<THREE.Mesh>(null);
  const lamp = useRef<THREE.PointLight>(null);
  const open = useRef(0);
  const glow = useRef(1);
  const geometry = useMemo(() => shadeGeometry(look.shape), [look.shape]);
  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((_, delta) => {
    const ease = still ? 1 : 1 - Math.exp(-delta * 7);
    open.current += (look.explode - open.current) * ease;
    glow.current += ((look.on ? 1 : 0) - glow.current) * ease;
    const t = lampTurn;
    if (!t.held) {
      t.angle += t.speed * delta;
      // A flick slows down to the idle turn.
      t.speed += ((still ? 0 : 0.25) - t.speed) * (1 - Math.exp(-delta * 2.5));
    }
    group.current?.rotation.set(0, t.angle, 0);
    stem.current?.position.setY(0.84 + open.current * 0.12);
    bulb.current?.position.setY(1.6 + open.current * 0.32);
    lamp.current?.position.setY(1.6 + open.current * 0.32);
    shade.current?.position.setY(1.42 + open.current * 0.62);
    if (lamp.current) lamp.current.intensity = glow.current * 26;
    if (bulb.current) (bulb.current.material as THREE.MeshStandardMaterial).emissiveIntensity = glow.current * 3.2;
    if (shade.current && look.shape === 2) (shade.current.material as THREE.MeshStandardMaterial).emissiveIntensity = glow.current * 0.8;
  });

  const paint = { color: look.colour, metalness: look.metal ? 0.95 : 0.15, roughness: look.metal ? 0.28 : 0.42 };
  return (
    <group ref={group}>
      <mesh position-y={0.05} castShadow receiveShadow>
        <cylinderGeometry args={[0.46, 0.5, 0.1, 96]} />
        <meshStandardMaterial {...paint} />
      </mesh>
      <mesh ref={stem} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 1.5, 32]} />
        <meshStandardMaterial color="#c9a45c" metalness={1} roughness={0.25} />
      </mesh>
      <mesh ref={bulb}>
        <sphereGeometry args={[0.11, 32, 32]} />
        <meshStandardMaterial color="#fff4dc" emissive="#ffcf8a" roughness={0.4} />
      </mesh>
      <pointLight ref={lamp} color="#ffcf8a" distance={7} decay={1.6} />
      <mesh ref={shade} geometry={geometry} castShadow={look.shape !== 2}>
        <meshStandardMaterial
          key={look.shape}
          {...paint}
          side={THREE.DoubleSide}
          transparent={look.shape === 2}
          opacity={look.shape === 2 ? 0.55 : 1}
          emissive={look.shape === 2 ? look.colour : "#000000"}
        />
      </mesh>
      {/* An off-centre switch on the base, so the turning shows. */}
      <mesh position={[0.3, 0.115, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.04, 32]} />
        <meshStandardMaterial color="#c9a45c" metalness={1} roughness={0.25} />
      </mesh>
    </group>
  );
}

export default function Lamp({ look, active, still }: { look: LampLook; active: boolean; still: boolean }) {
  return (
    <Canvas
      shadows
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.75]}
      camera={{ fov: 32, position: [0, 1.25, 6.1] }}
      onCreated={({ camera }) => camera.lookAt(0, 1.3, 0)}
    >
      <color attach="background" args={[GROUND]} />
      <fog attach="fog" args={[GROUND, 6.5, 11]} />
      <Reflections />
      <directionalLight position={[-3, 5, 4]} intensity={0.7} castShadow shadow-mapSize={[1024, 1024]} />
      <Model look={look} still={still} />
      <mesh rotation-x={-Math.PI / 2} receiveShadow>
        <circleGeometry args={[12, 64]} />
        <meshStandardMaterial color="#1b1e27" roughness={0.85} envMapIntensity={0.2} />
      </mesh>
    </Canvas>
  );
}
