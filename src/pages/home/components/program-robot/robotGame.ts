// Rules of the "program the robot" grid. No React here.

export type Command = 'forward' | 'left' | 'right' | 'pick';

export const COMMANDS: { id: Command; label: string; icon: string }[] = [
  { id: 'forward', label: 'Move forward', icon: 'ri-arrow-up-line' },
  { id: 'left', label: 'Turn left', icon: 'ri-corner-up-left-line' },
  { id: 'right', label: 'Turn right', icon: 'ri-corner-up-right-line' },
  { id: 'pick', label: 'Pick up', icon: 'ri-hand' },
];

export const SIZE = 5;
export const MAX_STEPS = 12;
export const BLOCK = { x: 3, y: 1 };

export interface Pose {
  x: number;
  y: number;
  /** Degrees clockwise from up. Not wrapped to 360, so the robot always turns the short way. */
  angle: number;
  holding: boolean;
  /** The last command could not be carried out. */
  missed: boolean;
}

export const START: Pose = { x: 0, y: SIZE - 1, angle: 0, holding: false, missed: false };

const HEADINGS = [
  { name: 'up', dx: 0, dy: -1 },
  { name: 'right', dx: 1, dy: 0 },
  { name: 'down', dx: 0, dy: 1 },
  { name: 'left', dx: -1, dy: 0 },
];

const heading = (angle: number) => HEADINGS[(((angle / 90) % 4) + 4) % 4];

export function step(pose: Pose, command: Command): Pose {
  if (command === 'left') return { ...pose, angle: pose.angle - 90, missed: false };
  if (command === 'right') return { ...pose, angle: pose.angle + 90, missed: false };

  const { dx, dy } = heading(pose.angle);
  const ahead = { x: pose.x + dx, y: pose.y + dy };
  const facingBlock = ahead.x === BLOCK.x && ahead.y === BLOCK.y;

  if (command === 'pick') {
    return facingBlock ? { ...pose, holding: true, missed: false } : { ...pose, missed: true };
  }

  // Move forward. The edge of the grid and the block itself are solid.
  const outside = ahead.x < 0 || ahead.y < 0 || ahead.x >= SIZE || ahead.y >= SIZE;
  return outside || facingBlock ? { ...pose, missed: true } : { ...pose, ...ahead, missed: false };
}

/** Spoken description for screen readers. */
export const describe = (pose: Pose) =>
  `Robot: row ${pose.y + 1}, column ${pose.x + 1}, facing ${heading(pose.angle).name}.`;
