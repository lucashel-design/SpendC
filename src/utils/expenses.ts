import type { Transaction, TransactionGroup } from "../types/transaction";

const AVERAGE_MONTHS = 3;

// first month of the period: ("2026-12", 3) -> "2026-09"
function getStartMonth(currentMonth: string, monthsBack: number): string {
  let year = Number(currentMonth.slice(0, 4));
  let month = Number(currentMonth.slice(5, 7)) - monthsBack;

  if (month <= 0) {
    month = month + 12;
    year = year - 1;
  }

  let monthText = String(month);
  if (monthText.length === 1) {
    monthText = "0" + monthText;
  }

  return year + "-" + monthText;
}

// amount spent in a month per group type or per category type.
export function getSpentInMonth(
  list: Transaction[],
  month: string,
  group: TransactionGroup,
  category?: string,
): number {
  let total = 0;
  let categoryTotal = 0;

  for (const transaction of list) {
    const isSameMonth = transaction.date.startsWith(month);
    const isSameGroup = transaction.group === group;
    const isSameCategory = transaction.category === category;

    if (isSameMonth && isSameGroup) {
      total = total + transaction.amount;
    }

    if (category) {
      if (isSameMonth && isSameCategory) {
        categoryTotal = categoryTotal + transaction.amount;
      }
    }
  }

  if (category) {
    return 0 - categoryTotal;
  }

  return 0 - total;
}

// 3 month average spent per month (excluding current month)
export function getMonthlyAverage(
  list: Transaction[],
  currentMonth: string,
  group: TransactionGroup,
  category?: string,
): number {
  const startMonth = getStartMonth(currentMonth, AVERAGE_MONTHS);

  // build the list of months in the period, without repetition
  const months: string[] = [];

  for (const transaction of list) {
    const month = transaction.date.slice(0, 7);
    const isInRange = month >= startMonth && month < currentMonth;
    const isNew = !months.includes(month);

    if (isInRange && isNew) {
      months.push(month);
    }
  }

  // in case there is not enough data
  if (months.length === 0) {
    return 0;
  }

  // sum spent per month and divide it by number of months accounted to get the average
  let total = 0;
  
  for (const month of months) {
    total = total + getSpentInMonth(list, month, group, category);
  }

  return total / months.length;
}

export function getCategories(
  list: Transaction[],
  currentMonth: string,
  group: TransactionGroup,
): string[] {
  const categories: string[] = [];
  const startMonth = getStartMonth(currentMonth, AVERAGE_MONTHS);

  for (const transaction of list) {
    const isNew = !categories.includes(transaction.category);
    const isSameGroup = transaction.group === group;
    const month = transaction.date.slice(0, 7);
    const isInRange = month >= startMonth && month <= currentMonth;
    
    // build the list of categories in the period, without repetition
    if (isInRange && isNew && isSameGroup) {
      categories.push(transaction.category);
    }
  }

  return categories;
}
