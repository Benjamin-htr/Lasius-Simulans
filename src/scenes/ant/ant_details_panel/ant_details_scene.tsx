import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useTrait } from "koota/react";
import { BoxLineGeometry } from "../../../components/three/box_line_geometry";
import { Position } from "../../../core/traits/position";
import { useSimulation } from "../../simulation/simulation_context";
import { Ants } from "../ant";

export function AntDetailsScene() {
  return (
    <Canvas
      style={{ width: "200px", height: "200px", border: "1px solid grey" }}
      orthographic
      camera={{ zoom: 10, position: [0, 0, 10000], up: [0, 0, 1], near: 0.1, far: 10000, rotateX: Math.PI / 4 }}
      color="white"
    >
      <AntDetailsContent />
    </Canvas>
  );
}

function AntDetailsContent() {
  const { config, selectedAnt } = useSimulation();
  const { gridSize } = config;
  const camera = useThree((state) => state.camera);

  const position = useTrait(selectedAnt, Position);

  useFrame(() => {
    if (position) {
      camera.position.set(position.x, position.y, 1000);
      camera.rotation.set(0, 0, 0);
      camera.updateProjectionMatrix();
    }
  });

  return (
    <>
      <ambientLight intensity={Math.PI} />
      <Ants />
      <lineSegments>
        <BoxLineGeometry args={[gridSize.width, gridSize.height, 1, 1, 1]} />
        <lineBasicMaterial color="red" />
      </lineSegments>
    </>
  );
}
