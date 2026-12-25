import { markShapes } from '../markShapes';
import { BLOCK, SIZE, describe, type Pose } from './robotGame';

const CELL = 100;
const centre = (n: number) => n * CELL + CELL / 2;

const Block = () => (
  <>
    <rect x="-24" y="-24" width="48" height="48" rx="9" className="fill-spark" />
    <rect x="-13" y="-13" width="26" height="26" rx="5" fill="none" stroke="#0E1116" strokeOpacity="0.25" strokeWidth="3" />
  </>
);

/** Top-down view of the grid. The robot is drawn facing up and rotated to its heading. */
export default function RobotBoard({ pose, move, run }: { pose: Pose; move: number; run: number }) {
  return (
    <svg
      viewBox={`0 0 ${SIZE * CELL} ${SIZE * CELL}`}
      className="block w-full"
      role="img"
      aria-label={`Grid ${SIZE} by ${SIZE}. ${describe(pose)} ${
        pose.holding ? 'Holding the yellow block.' : `Yellow block: row ${BLOCK.y + 1}, column ${BLOCK.x + 1}.`
      }`}
    >
      <g stroke="#fff" strokeOpacity="0.09" strokeWidth="2">
        {Array.from({ length: SIZE - 1 }, (_, i) => (
          <g key={i}>
            <line x1={(i + 1) * CELL} y1="0" x2={(i + 1) * CELL} y2={SIZE * CELL} />
            <line x1="0" y1={(i + 1) * CELL} x2={SIZE * CELL} y2={(i + 1) * CELL} />
          </g>
        ))}
      </g>

      {!pose.holding && (
        <g data-target transform={`translate(${centre(BLOCK.x)} ${centre(BLOCK.y)})`}>
          <circle r="40" fill="none" strokeWidth="2.5" strokeDasharray="6 8" className="stroke-spark" opacity="0.6" />
          <Block />
        </g>
      )}

      {/* The celebration: our mark opens out from under the robot. */}
      {pose.holding && (
        <g transform={`translate(${centre(pose.x)} ${centre(pose.y)})`} className="motion-reduce:hidden" aria-hidden="true">
          <g className="mark-burst">
            <g transform="scale(0.34) translate(-1000 -760)" className="fill-spark">
              {markShapes.map((shape) => (
                <path key={shape.letter} d={shape.d} />
              ))}
            </g>
          </g>
        </g>
      )}

      {/* Keyed by run so that going back to the start is instant, not a drive across the grid. */}
      <g
        key={run}
        data-robot={`${pose.x},${pose.y},${((pose.angle % 360) + 360) % 360}`}
        style={{
          transform: `translate(${centre(pose.x)}px, ${centre(pose.y)}px) rotate(${pose.angle}deg)`,
          transition: 'transform 420ms cubic-bezier(0.45, 0, 0.25, 1)',
        }}
      >
        <g key={move} className={pose.missed ? 'robot-nudge' : undefined}>
          <rect x="-37" y="-18" width="13" height="50" rx="6" fill="#565C68" />
          <rect x="24" y="-18" width="13" height="50" rx="6" fill="#565C68" />
          {/* Gripper */}
          <path d="M-17 -28 V-44 M17 -28 V-44" stroke="#B8BDC7" strokeWidth="7" strokeLinecap="round" />
          <rect x="-28" y="-30" width="56" height="66" rx="17" fill="#F3F3F4" />
          <rect x="-17" y="-22" width="34" height="9" rx="4.5" className="fill-spark" />
          <circle cy="8" r="13" fill="#0E1116" />
          <circle cy="8" r="5" className="fill-spark" />
          {pose.holding && (
            <g transform="translate(0 -38) scale(0.6)">
              <Block />
            </g>
          )}
        </g>
      </g>
    </svg>
  );
}
