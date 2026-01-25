import type { Mesh } from "three";
import type { PositionRecord } from "../../core/traits/position";
import type { SelectableRecord } from "../../core/traits/selectable";
import { ANT_MAX_Z } from "../simulation/simulation_config";

export type SelectedAnt = { selectable: SelectableRecord; position: PositionRecord } | null;

export function updateSelectedAntRing(selectedAnt: SelectedAnt, ringRef: React.RefObject<Mesh | null>) {
  if (!ringRef.current) return;

  if (selectedAnt?.selectable.isSelected) {
    ringRef.current.position.set(selectedAnt.position.x, selectedAnt.position.y, ANT_MAX_Z + 1);
    ringRef.current.visible = true;
  } else {
    ringRef.current.visible = false;
  }
}
