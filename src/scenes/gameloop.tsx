import { useFrame } from "@react-three/fiber";
import { useWorld } from "koota/react";
import { useMemo } from "react";
import { createMovementSystem } from "../core/systems/movement";
import { pollInput } from "../core/systems/poll-input";
import { selection } from "../core/systems/selection";
import { useSimulation } from "./simulation/simulation_context";

export function GameLoop() {
  const world = useWorld();
  const { config, setSelectedAnt } = useSimulation();

  const movementSystem = useMemo(() => createMovementSystem(world, config), [config, world]);

  useFrame((state, delta) => {
    pollInput(world);
    selection(world, state.camera, setSelectedAnt);
    movementSystem(delta);
  });

  return null;
}
