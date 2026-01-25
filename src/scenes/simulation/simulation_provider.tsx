import type { Entity } from "koota";
import { type ReactNode, useState } from "react";
import { type simulationConfig } from "./simulation_config";
import { SimulationContext } from "./simulation_context";

interface SimulationProviderProps {
  config: typeof simulationConfig;
  children: ReactNode;
}

export function SimulationProvider({ config, children }: SimulationProviderProps) {
  const [selectedAnt, setSelectedAnt] = useState<Entity | null>(null);

  return (
    <SimulationContext.Provider value={{ config, selectedAnt, setSelectedAnt }}>{children}</SimulationContext.Provider>
  );
}
