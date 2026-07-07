interface GameLogProps {
  entries: string[];
}

/** Shows the most recent actions, newest first. */
export function GameLog({ entries }: GameLogProps) {
  return (
    <section className="log" aria-label="Game log">
      <h2 className="log__title">Game Log</h2>
      {entries.length === 0 ? (
        <p className="log__empty">No moves yet. Fire at the Enemy Board!</p>
      ) : (
        <ul className="log__list">
          {entries.map((entry, i) => (
            <li key={entries.length - i} className="log__item">
              {entry}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
