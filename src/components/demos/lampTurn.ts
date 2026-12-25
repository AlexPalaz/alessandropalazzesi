/**
 * How the lamp is turned: the pointer writes it, the 3D reads it. Kept outside
 * React on purpose, like `src/stage/state.ts`: it changes every frame.
 */
export const lampTurn = { angle: 0.5, speed: 0.25, held: false };
