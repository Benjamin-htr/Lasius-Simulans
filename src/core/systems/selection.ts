import type { Entity, World } from "koota";
import * as THREE from "three/webgpu";
import { Input } from "../traits/input";
import { Position } from "../traits/position";
import { Selectable } from "../traits/selectable";

let currentlySelected: Entity | null = null;

// Reusable objects to avoid allocations
const raycaster = new THREE.Raycaster();
const mouseVector = new THREE.Vector2();
const entityPos = new THREE.Vector3();

/**
 * System that handles click-based selection of entities
 */
export function selection(world: World, camera: THREE.Camera, setSelectedAnt?: (ant: Entity | null) => void) {
  const input = world.get(Input);

  if (!input?.selectAnt) return;

  console.log(input);

  world.set(Input, { ...input, selectAnt: false });

  let closestEntity: Entity | null = null;
  let closestDistance = Infinity;

  // Setup raycaster once before the loop
  mouseVector.set(input.mouse.x, input.mouse.y);
  raycaster.setFromCamera(mouseVector, camera);

  const selectableEntities = world.query(Position, Selectable);

  for (const entity of selectableEntities) {
    const position = entity.get(Position);
    const selectable = entity.get(Selectable);

    if (!position || !selectable) continue;

    // Reuse entityPos vector
    entityPos.set(position.x, position.y, position.z);
    const distance = raycaster.ray.distanceToPoint(entityPos);

    if (distance < selectable.radius && distance < closestDistance) {
      closestEntity = entity;
      closestDistance = distance;
      console.log(`🎯 Potential entity found! ID: ${entity.id()}, Distance: ${distance.toFixed(3)}`);
    }
  }

  // Only deselect if needed
  if (currentlySelected && currentlySelected !== closestEntity) {
    const selectable = currentlySelected.get(Selectable);

    if (selectable) {
      currentlySelected.set(Selectable, { ...selectable, isSelected: false });
      console.log("❌ Deselected entity:", currentlySelected.id());
    }
  }

  // Select new entity
  if (closestEntity) {
    const selectable = closestEntity.get(Selectable);
    const position = closestEntity.get(Position);

    if (selectable && position) {
      closestEntity.set(Selectable, { ...selectable, isSelected: true });
      currentlySelected = closestEntity;
      setSelectedAnt?.(closestEntity);

      console.log("✅ Entity selected!", {
        entityId: closestEntity.id(),
        position: { x: position.x.toFixed(1), y: position.y.toFixed(1), z: position.z.toFixed(1) },
        distance: closestDistance.toFixed(3),
      });
    }
  } else {
    currentlySelected = null;
    setSelectedAnt?.(null);
  }
}
