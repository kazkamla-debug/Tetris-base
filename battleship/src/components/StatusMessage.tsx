interface StatusMessageProps {
  message: string;
  // A semantic tone used to colour the banner.
  tone: 'neutral' | 'hit' | 'miss' | 'win' | 'lose' | 'thinking';
}

export function StatusMessage({ message, tone }: StatusMessageProps) {
  return (
    <div className={`status status--${tone}`} role="status" aria-live="polite">
      {message}
    </div>
  );
}
