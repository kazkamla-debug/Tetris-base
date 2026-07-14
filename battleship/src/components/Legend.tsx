/** Visual key explaining what each cell color / marker means. */
const ITEMS: { cls: string; marker: string; label: string }[] = [
  { cls: 'unknown', marker: '', label: 'うみ（まだ）' },
  { cls: 'ship', marker: '🚢', label: 'じぶんのふね' },
  { cls: 'miss', marker: '💧', label: 'はずれ' },
  { cls: 'hit', marker: '🔥', label: 'あたり' },
  { cls: 'sunk', marker: '💥', label: 'しずんだ' },
];

export function Legend() {
  return (
    <section className="legend" aria-label="マークのせつめい">
      <h2 className="legend__title">マークのいみ</h2>
      <ul className="legend__list">
        {ITEMS.map((item) => (
          <li key={item.cls} className="legend__item">
            <span className={`cell cell--${item.cls} legend__swatch`}>
              {item.marker}
            </span>
            <span className="legend__label">{item.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
