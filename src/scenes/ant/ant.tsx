import { Instances } from "@react-three/drei";
import { useFrame, useLoader } from "@react-three/fiber";
import { useWorld } from "koota/react";
import { useMemo, useRef } from "react";
import * as THREE from "three/webgpu";
import { Position } from "../../core/traits/position";
import { Rotation } from "../../core/traits/rotation";
import { Selectable } from "../../core/traits/selectable";
import { ANT_COUNT } from "../simulation/simulation_config";
import { useSimulation } from "../simulation/simulation_context";
import { type SelectedAnt, updateSelectedAntRing } from "./ant_helpers";
import { OutlinedRing } from "./outlined_ring";

export function Ants() {
  const world = useWorld();
  const { config } = useSimulation();
  const loadedTexture = useLoader(THREE.TextureLoader, "lasius-niger.png");
  const instancesRef = useRef<THREE.InstancedMesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  // Shared texture for all ants - rotate by 90 degrees
  const texture = useMemo(() => {
    const tex = loadedTexture.clone();
    tex.rotation = -Math.PI / 2;
    tex.center.set(0.5, 0.5);
    tex.needsUpdate = true;
    return tex;
  }, [loadedTexture]);

  const tempObject = useMemo(() => new THREE.Object3D(), []);

  useFrame(() => {
    if (!instancesRef.current) return;

    instancesRef.current.frustumCulled = false;

    let selectedAnt: SelectedAnt = null;
    const entities = world.query(Position, Rotation, Selectable);

    entities.updateEach(([position, rotation, selectable], _, index) => {
      tempObject.position.set(position.x, position.y, position.z);
      tempObject.rotation.z = rotation.angle;
      tempObject.updateMatrix();
      instancesRef.current!.setMatrixAt(index, tempObject.matrix);

      if (selectable.isSelected) {
        selectedAnt = { selectable, position };
      }
    });

    updateSelectedAntRing(selectedAnt, ringRef);
    instancesRef.current.instanceMatrix.needsUpdate = true;
    instancesRef.current.count = ANT_COUNT;
  });

  return (
    <>
      <Instances ref={instancesRef} limit={ANT_COUNT} count={ANT_COUNT}>
        <boxGeometry args={[config.antSize.length, config.antSize.length * 0.816, config.antSize.height]} />
        <meshStandardMaterial map={texture} transparent alphaTest={0.001} />
      </Instances>
      <OutlinedRing innerRadius={config.antSize.length * 0.7} thickness={0.3} color="#00ff00" ref={ringRef} />
    </>
  );
}
