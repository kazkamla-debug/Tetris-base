interface StatusMessageProps {
  message: string;
  /** Optional tone for styling (e.g. win/lose/hit/miss). */
  tone?: 'neutral' | 'hit' | 'miss' | 'win' | 'lose';
}

export function StatusMessage({ message, tone = 'neutral' }: StatusMessageProps) {
  return (
    <div className={`status status--${tone}`} role="status" aria-live="polite">
      {message}
    </div>
  );
}
