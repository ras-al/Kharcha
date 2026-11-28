import { monthLabel } from '../../lib/dates';
import { formatINR } from '../../lib/format';

/** One hostel stay: deposit, advance, and the monthly fees as a mini bar list. */
export default function HostelStay({ stay, onEdit }) {
  const max = Math.max(...stay.months.map((m) => m.amount), 1);
  return (
    <section className="card p-5" aria-labelledby={`stay-${stay.stay}`}>
      <div className="flex items-baseline justify-between gap-3">
        <h3 id={`stay-${stay.stay}`} className="text-xl">{stay.label}</h3>
        <p className="num text-2xl font-extrabold whitespace-nowrap">{formatINR(stay.paidTotal)}</p>
      </div>
      <div className="flex items-baseline justify-between gap-3 text-sm text-muted font-semibold mt-0.5">
        <span>{stay.from ? `${monthLabel(stay.from, 'MMM yyyy')} to ${monthLabel(stay.to, 'MMM yyyy')}` : 'No months yet'}</span>
        <span className="whitespace-nowrap num">avg {formatINR(stay.average, { whole: true })}/mo</span>
      </div>

      <div className="grid grid-cols-2 gap-3 mt-4">
        <OneOffTile
          label="Deposit"
          entry={stay.deposit}
          note={stay.deposit?.refundable ? 'Refundable' : null}
          onClick={() => onEdit?.(stay.deposit || { stay: stay.stay, label: stay.label, kind: 'deposit' })}
        />
        <OneOffTile
          label="Advance"
          entry={stay.advance}
          onClick={() => onEdit?.(stay.advance || { stay: stay.stay, label: stay.label, kind: 'advance' })}
        />
      </div>

      <ul className="mt-4 space-y-1.5" aria-label={`${stay.label} monthly fees`}>
        {stay.months.map((m) => (
          <li key={m.id}>
            <button
              type="button"
              className="w-full flex items-center gap-3 rounded-badge px-1.5 min-h-[40px] hover:bg-sunk active:bg-sunk text-left"
              onClick={() => onEdit?.(m)}
              aria-label={`Edit ${monthLabel(m.month, 'MMMM yyyy')} fee, ${formatINR(m.amount)}`}
            >
              <span className="w-14 shrink-0 text-sm font-semibold text-muted">{monthLabel(m.month, 'MMM yy')}</span>
              <span className="flex-1 h-2.5 rounded-[3px] bg-sunk overflow-hidden" aria-hidden="true">
                <span className="block h-full rounded-[3px] bg-accent" style={{ width: `${(m.amount / max) * 100}%` }} />
              </span>
              <span className="num font-bold text-sm w-[4.5rem] shrink-0 text-right">{formatINR(m.amount)}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className="text-xs text-muted mt-3">Tap a month, the deposit or the advance to change it. Each month is the fee for that month. In the old workbook it was usually paid at the end of the following month.</p>
    </section>
  );
}

/** Deposit or advance tile. Tapping edits it, or adds one when there is none. */
function OneOffTile({ label, entry, note, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-tile bg-sunk p-3 text-left hover:bg-line transition-colors duration-150"
      aria-label={entry ? `Edit ${label.toLowerCase()}, ${formatINR(entry.amount)}` : `Add ${label.toLowerCase()}`}
    >
      <span className="block text-xs font-bold text-muted">{label}</span>
      <span className={`block num font-extrabold text-lg ${entry ? '' : 'text-muted'}`}>{entry ? formatINR(entry.amount) : 'Add'}</span>
      {note && <span className="block text-xs font-semibold text-income">{note}</span>}
    </button>
  );
}
