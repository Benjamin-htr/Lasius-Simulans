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
    }
  }

  // Deselect previous entity if needed
  if (currentlySelected && currentlySelected !== closestEntity) {
    const selectable = currentlySelected.get(Selectable);
    if (selectable) {
      currentlySelected.set(Selectable, { ...selectable, isSelected: false });
    }
  }

  // Select new entity or clear selection
  if (closestEntity) {
    const selectable = closestEntity.get(Selectable);
    if (selectable) {
      closestEntity.set(Selectable, { ...selectable, isSelected: true });
      currentlySelected = closestEntity;
      setSelectedAnt?.(closestEntity);
    }
  } else {
    currentlySelected = null;
    setSelectedAnt?.(null);
  }
}
