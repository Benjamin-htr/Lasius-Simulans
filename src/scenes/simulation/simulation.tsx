import { useThree } from "@react-three/fiber";
import { useEffect } from "react";
import { BoxLineGeometry } from "../../components/three/box_line_geometry";
import { initializeEventListeners } from "../../core/systems/poll-input";
import { Ants } from "../ant/ant";
import { useSimulation } from "./simulation_context";

export function Simulation() {
  const { config } = useSimulation();
  const { gl } = useThree();

  // Setup selectionV2 system
  useEffect(() => {
    return initializeEventListeners(gl.domElement);
  }, [gl]);

  return (
    <>
      <ambientLight intensity={Math.PI} />

      <Ants />

      <lineSegments>
        <BoxLineGeometry args={[config.gridSize.width, config.gridSize.height, 1, 1, 1]} />
        <lineBasicMaterial color="red" />
      </lineSegments>
    </>
  );
}
