import { useActions } from "koota/react";
import { useEffect } from "react";
import { actions } from "../core/actions";
import { ANT_COUNT } from "./simulation/simulation_config";

export function Startup() {
  const { spawnAnts, destroyAllAnts } = useActions(actions);

  useEffect(() => {
    spawnAnts(ANT_COUNT);

    return () => {
      destroyAllAnts();
    };
  }, [spawnAnts, destroyAllAnts]);

  return null;
}
