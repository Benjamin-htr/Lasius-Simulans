import { Canvas, extend, useFrame, useThree } from "@react-three/fiber";
import { useTrait, useWorld } from "koota/react";
import { useEffect, useMemo } from "react";
import { BoxLineGeometry as THREEBoxLineGeometry } from "three/examples/jsm/Addons.js";
import { createMovementSystem } from "../../core/systems/movement";
import { initializeEventListeners, pollInput } from "../../core/systems/poll-input";
import { selection } from "../../core/systems/selection";
import { Position } from "../../core/traits/position";
import { Ants } from "../ant/ant";
import { useSimulation } from "./simulation_context";

const BoxLineGeometry = extend(THREEBoxLineGeometry);

export function Simulation() {
  const { config } = useSimulation();
  const world = useWorld();
  const { gridSize } = config;
  const { gl, camera } = useThree();

  const movementSystem = useMemo(() => createMovementSystem(world, config), [config, world]);

  // Setup selectionV2 system
  useEffect(() => {
    return initializeEventListeners(gl.domElement);
  }, [gl]);

  useFrame((_, delta) => {
    pollInput(world);
    selection(world, camera);
    movementSystem(delta);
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

export const SubScene = () => {
  return (
    <Canvas
      style={{ width: "200px", height: "200px", border: "1px solid grey" }}
      orthographic
      camera={{ zoom: 10, position: [0, 0, 10000], up: [0, 0, 1], near: 0.1, far: 10000, rotateX: Math.PI / 4 }}
      color="white"
    >
      <SubSimulation />
      {/* <Perf position="bottom-left" /> */}
    </Canvas>
  );
};

const SubSimulation = () => {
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
};
