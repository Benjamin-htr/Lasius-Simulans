import { MapControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { WorldProvider } from "koota/react";
import { useControls } from "leva";
import { Perf } from "r3f-perf";
import { useMemo } from "react";
import { initWorld } from "../core/world";
import "./app.css";
import { GameLoop } from "./gameloop";
import { Simulation, SubScene } from "./simulation/simulation";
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
      {selectedAnt && (
        <div
          className="sub-scene-panel"
          style={{
            position: "fixed",
            bottom: 10,
            right: 10,
            boxShadow: "0 0 10px rgba(0,0,0,0.5)",
            padding: "10px",
            borderRadius: "5px",
            backgroundColor: "white",
          }}
        >
          <SubScene />
          <div>
            <h3>Sub Scene</h3>
          </div>
        </div>
      )}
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
