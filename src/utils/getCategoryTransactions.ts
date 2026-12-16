import type { Transaction } from "../types/transaction";

export function getCategoryTransactions(
  list: Transaction[],
  month: string,
  category: string,
): Transaction[] {
  const filteredList = list.filter(
    (transaction) =>
      transaction.date.slice(0, 7) === month &&
      transaction.category === category,
  );

  return filteredList.sort((a, b) => b.date.localeCompare(a.date));
}
