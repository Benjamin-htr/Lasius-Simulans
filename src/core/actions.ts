import { createActions } from "koota";
import { ANT_MAX_Z } from "../scenes/simulation/simulation_config";
import { nameManager } from "./name-manager";
import { AntSettings, AntState } from "./traits/ant";
import { Position } from "./traits/position";
import { Rotation } from "./traits/rotation";
import { Selectable } from "./traits/selectable";
import { Velocity } from "./traits/velocity";

export const actions = createActions((world) => ({
  spawnAnts: (count: number) => {
    for (let i = 0; i < count; i++) {
      const z = (i / count) * ANT_MAX_Z;
      world.spawn(
        // We change z to avoid z-fighting bug
        Position({ x: 0, y: 0, z: z }),
        Velocity({ x: 5, y: 0 }),
        Rotation({ angle: 0 }),
        AntSettings({
          name: nameManager.chooseName(),
          maxSpeed: 10,
          acceleration: 40.0,
          randomSteerStrength: 1.0,
          randomSteerMaxDuration: 1.5,
          collisionRadius: 1.5,
          targetSteerStrength: 4.0,
        }),
        AntState({
          nextRandomSteerTime: 0,
          randomSteerForce: { x: 0, y: 0 },
          forwardDir: { x: 1, y: 0 },
        }),
        Selectable({ isSelected: false, radius: 2.0 }),
      );
    }
  },
  destroyAllAnts: () => {
    const ants = world.query(AntSettings);
    for (const ant of ants) {
      ant.destroy();
    }
    nameManager.reset();
  },
}));
