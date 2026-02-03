import { useTrait } from "koota/react";
import { AntSettings } from "../../../core/traits/ant";
import { useSimulation } from "../../simulation/simulation_context";
import { AntDetailsScene } from "./ant_details_scene";

export function AntDetailsPanel() {
  const { selectedAnt } = useSimulation();
  const antSettings = useTrait(selectedAnt, AntSettings);

  return (
    <div
      className="ant-details-panel"
      style={{
        position: "fixed",
        bottom: 10,
        right: 10,
        boxShadow: "0 0 10px rgba(0,0,0,0.5)",
        padding: "10px",
        borderRadius: "5px",
        backgroundColor: "var(--main-bg-color)",
      }}
    >
      <h3>Selected Ant</h3>
      <p>Name: {antSettings?.name}</p>
      <AntDetailsScene />
    </div>
  );
}
