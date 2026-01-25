import type { Color } from "@react-three/fiber";
import { forwardRef } from "react";
import * as THREE from "three/webgpu";

type OutlinedRingProps = {
  innerRadius: number;
  thickness?: number;
  color?: Color;
} & React.ComponentPropsWithoutRef<"mesh">;

export const OutlinedRing = forwardRef<THREE.Mesh, OutlinedRingProps>(
  ({ thickness = 0.1, color = "#00ff00", innerRadius = 1 }, ref) => {
    return (
      <mesh ref={ref}>
        <ringGeometry args={[innerRadius, innerRadius + thickness, 32]} />
        <meshBasicMaterial color={color} side={THREE.FrontSide} transparent opacity={0.8} />
      </mesh>
    );
  },
);
