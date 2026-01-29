'use client';

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, PerspectiveCamera, MeshTransmissionMaterial } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function FloatingTile({ position, rotation, scale, color }: any) {
    const mesh = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (!mesh.current) return;
        mesh.current.rotation.x += 0.002;
        mesh.current.rotation.y += 0.003;
    });

    return (
        <Float floatIntensity={2} rotationIntensity={1} speed={1.5}>
            <mesh ref={mesh} position={position} rotation={rotation} scale={scale}>
                <boxGeometry args={[1, 1, 0.1]} />
                <MeshTransmissionMaterial
                    backside
                    backsideThickness={5}
                    thickness={2}
                    roughness={0.1}
                    transmission={0.95}
                    ior={1.2}
                    chromaticAberration={0.1}
                    background={new THREE.Color('#030303')}
                    color={color}
                />
            </mesh>
        </Float>
    );
}

function Scene() {
    const tiles = useMemo(() => {
        return Array.from({ length: 15 }).map((_, i) => ({
            position: [
                (Math.random() - 0.5) * 15,
                (Math.random() - 0.5) * 10,
                (Math.random() - 0.5) * 10
            ],
            rotation: [Math.random() * Math.PI, Math.random() * Math.PI, 0],
            scale: Math.random() * 0.5 + 0.5,
            color: Math.random() > 0.5 ? '#3b82f6' : '#8b5cf6'
        }));
    }, []);

    return (
        <>
            <ambientLight intensity={0.5} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
            <pointLight position={[-10, -10, -10]} intensity={1} />

            {tiles.map((tile: any, i) => (
                <FloatingTile key={i} {...tile} />
            ))}

            <Environment preset="city" />
        </>
    );
}

export default function HeroScene() {
    return (
        <div className="absolute inset-0 z-0">
            <Canvas dpr={[1, 2]}>
                <PerspectiveCamera makeDefault position={[0, 0, 10]} />
                <Scene />
            </Canvas>
        </div>
    );
}
