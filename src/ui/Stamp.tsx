import { formatDate } from '../engine/labels';

type Props = { date: string; fresh?: boolean; className?: string };

/** The postmark that lands when an item is marked Cancel. Decorative: the radio button carries the state. */
export function Stamp({ date, fresh, className = '' }: Props) {
  const short = formatDate(date).split(' ').slice(0, 2).join(' ');
  return (
    <svg className={`stamp ${className}`} data-fresh={fresh ? 'true' : 'false'} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <circle cx="32" cy="32" r="29" fill="none" stroke="currentColor" strokeWidth="3" />
      <circle cx="32" cy="32" r="24" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <text x="32" y="25.5" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="currentColor" fontFamily="inherit">Cancel</text>
      <text x="32" y="39" textAnchor="middle" fontSize="12" fontWeight="700" fill="currentColor" fontFamily="inherit">{short}</text>
      <path d="M6 46 q5.5-5 11 0 t11 0 t11 0 t11 0 t11 0" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function LogoMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M12 0C8 5 3 9 3 14a9 9 0 0 0 18 0C21 9 16 5 12 0Z" fill="var(--red-text)" />
      <path d="M7.6 14.3l3 3 6-6" fill="none" stroke="var(--surface)" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
