import { MapControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { WorldProvider } from "koota/react";
import { useControls } from "leva";
import { Perf } from "r3f-perf";
import { useMemo } from "react";
import { initWorld } from "../core/world";
import { AntDetailsPanel } from "./ant/ant_details_panel/ant_details_panel";
import "./app.css";
import { GameLoop } from "./gameloop";
import { Simulation } from "./simulation/simulation";
import { simulationConfig } from "./simulation/simulation_config";
import { useSimulation } from "./simulation/simulation_context";
import { SimulationProvider } from "./simulation/simulation_provider";
import { Startup } from "./startup";

function AppContent() {
  const { selectedAnt } = useSimulation();

  return (
    <>
      <Startup />
      <Canvas
        id="main-canvas"
        orthographic
        camera={{ zoom: 5, position: [0, 0, 10000], up: [0, 0, 1], near: 0.1, far: 10000 }}
        color="white"
      >
        <MapControls enableRotate={false} zoomToCursor />
        <Perf position="top-left" />
        <Simulation />
        <GameLoop />
      </Canvas>
      {selectedAnt && <AntDetailsPanel />}
    </>
  );
}

export function App() {
  const controlledConfig = useControls(simulationConfig);
  const world = useMemo(() => initWorld(), []);

  return (
    <WorldProvider world={world}>
      <SimulationProvider config={controlledConfig}>
        <AppContent />
      </SimulationProvider>
    </WorldProvider>
  );
}
