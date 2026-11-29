import { HandCoins } from '@phosphor-icons/react';
import { differenceInCalendarDays, format } from 'date-fns';
import { useDebtDate } from '../../hooks/useDebtDate';

/** Shown when editing an expense that settled a debt: who, when borrowed, how long owed. */
export default function SettledDebtNote({ tx }) {
  const info = useDebtDate(tx);
  if (!info?.date) return null;
  const days = differenceInCalendarDays(tx.date, info.date);
  return (
    <div className="flex items-start gap-3 rounded-control bg-sunk p-3 text-sm">
      <HandCoins size={20} weight="bold" className="shrink-0 mt-0.5" aria-hidden="true" />
      <p>
        <b>Settled debt</b>
        {info.debt?.person ? ` to ${info.debt.person}` : ''}. Borrowed on <b className="num">{format(info.date, 'd MMM yyyy')}</b>
        {days > 0 ? `, paid back ${days} day${days === 1 ? '' : 's'} later.` : ', paid back the same day.'}
      </p>
    </div>
  );
}
