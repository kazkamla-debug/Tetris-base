/** A short, friendly "how to play" strip aimed at young players. */
export function HowToPlay() {
  return (
    <ol className="howto" aria-label="あそびかた">
      <li className="howto__step">
        <span className="howto__num">1</span>
        <span className="howto__text">
          みぎの<strong>「てきのうみ」</strong>のマスをクリックしてこうげき！
        </span>
      </li>
      <li className="howto__step">
        <span className="howto__num">2</span>
        <span className="howto__text">
          <span className="howto__icon">🔥</span>があたり、
          <span className="howto__icon">💧</span>ははずれだよ
        </span>
      </li>
      <li className="howto__step">
        <span className="howto__num">3</span>
        <span className="howto__text">
          てきのふね<strong>5せき</strong>をぜんぶしずめたらかち！🎉
        </span>
      </li>
    </ol>
  );
}
