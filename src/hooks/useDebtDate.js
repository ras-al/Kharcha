import { useMemo } from 'react';
import { useCollection } from './useCollection';

/**
 * When the debt behind a settled-debt expense was taken. New expenses carry
 * `debtDate`; ones settled before that field existed are matched to their
 * debt through `transactionId`. Returns null for every other transaction.
 */
export function useDebtDate(tx) {
  const { data: debts } = useCollection('debts');
  return useMemo(() => {
    if (!tx || tx.origin !== 'debt') return null;
    if (tx.debtDate) return { date: tx.debtDate, debt: debts.find((d) => d.id === tx.debtId) || null };
    const debt = debts.find((d) => d.transactionId === tx.id || (tx.debtId && d.id === tx.debtId));
    return debt?.date ? { date: debt.date, debt } : null;
  }, [tx, debts]);
}
