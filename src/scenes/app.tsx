import { MapControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { WorldProvider } from "koota/react";
import { useControls } from "leva";
import { Perf } from "r3f-perf";
import { useMemo } from "react";
import "./app.css";
import { GameLoop } from "./gameloop";
import { Simulation, SubScene } from "./simulation/simulation";
import { ANT_COUNT, simulationConfig } from "./simulation/simulation_config";
import { SimulationProvider } from "./simulation/simulation_provider";
import { initWorld } from "./simulation/world_init";

export function App() {
  const controlledConfig = useControls(simulationConfig);
  const world = useMemo(() => initWorld({ antCount: ANT_COUNT }), []);

  return (
    <WorldProvider world={world}>
      <SimulationProvider config={controlledConfig}>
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
        <div
          style={{
            position: "fixed",
            bottom: 10,
            right: 10,
            boxShadow: "0 0 10px rgba(0,0,0,0.5)",
            padding: "10px",
            borderRadius: "5px",
            backgroundColor: "rgba(19, 19, 19, 1)",
          }}
        >
          <SubScene />
          <div>
            <h3>Sub Scene</h3>
          </div>
        </div>
      </SimulationProvider>
    </WorldProvider>
  );
}
