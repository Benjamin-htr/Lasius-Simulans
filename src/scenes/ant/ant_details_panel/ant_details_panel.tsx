import { AntDetailsScene } from "./ant_details_scene";

export function AntDetailsPanel() {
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
        backgroundColor: "white",
      }}
    >
      <h3>Selected Ant</h3>
      <AntDetailsScene />
    </div>
  );
}
