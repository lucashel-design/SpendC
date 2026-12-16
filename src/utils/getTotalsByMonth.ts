import type { MonthTotals, Transaction } from "../types/transaction";

export function getTotalsByMonth(
  list: Transaction[],
  month: string,
): MonthTotals {
  const ofMonth = list.filter(
    (t) => t.date.startsWith(month) && t.group !== "movimento",
  );

  const income = ofMonth
    .filter((t) => t.amount > 0)
    .reduce((sum, t) => sum + t.amount, 0);

  const expense = ofMonth
    .filter((t) => t.amount < 0)
    .reduce((sum, t) => sum + t.amount, 0);

  return { income, expense, net: income + expense };
}
