import type { Ship } from '../game/types';
import { shipNameJa } from '../game/format';

interface FleetStatusProps {
  /** Heading, e.g. "てきのふね". */
  label: string;
  ships: Ship[];
}

/** Shows how many ships are still afloat, with one icon per ship. */
export function FleetStatus({ label, ships }: FleetStatusProps) {
  const remaining = ships.filter((ship) => !ship.sunk).length;
  return (
    <div className="fleet">
      <span className="fleet__label">{label}</span>
      <span className="fleet__icons" aria-hidden="true">
        {ships.map((ship, i) => (
          <span
            key={`${ship.type}-${i}`}
            className={`fleet__ship${ship.sunk ? ' fleet__ship--sunk' : ''}`}
            title={shipNameJa(ship.type)}
          >
            {ship.sunk ? '💥' : '🚢'}
          </span>
        ))}
      </span>
      <span className="fleet__count">
        のこり {remaining} / {ships.length}
      </span>
    </div>
  );
}
