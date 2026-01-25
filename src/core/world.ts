import { createWorld } from "koota";
import { Input } from "./traits/input";

export function initWorld() {
  const world = createWorld(Input);

  return world;
}
