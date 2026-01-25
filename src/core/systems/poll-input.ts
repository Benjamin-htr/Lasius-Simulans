import type { World } from "koota";
import { Input } from "../traits/input";

const keys = {
  mousdownRight: false,
};

// Track mouse movement
const mousePos = { x: 0, y: 0 };

export function initializeEventListeners(canvas: HTMLCanvasElement) {
  canvas.addEventListener("contextmenu", (event: MouseEvent) => {
    event.preventDefault();
    console.log("Right mouse button clicked");
    keys.mousdownRight = true;
  });

  // Mouse movement
  window.addEventListener("mousemove", (e) => {
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    mousePos.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mousePos.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  });
}

export function pollInput(world: World) {
  world.set(Input, {
    mouse: { x: mousePos.x, y: mousePos.y },
    selectAnt: keys.mousdownRight,
  });

  // Reset one-time inputs
  keys.mousdownRight = false;
}
