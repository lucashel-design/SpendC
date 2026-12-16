import { useState } from "react";
import type { Transaction, TransactionGroup } from "../../types/transaction";
import {
  getCategories,
  getMonthlyAverage,
  getSpentInMonth,
} from "../../utils/expenses";
import { HealthBar } from "../HealthBar";
import { getCategoryTransactions } from "../../utils/getCategoryTransactions";
import { TransactionList } from "../TransactionList";
import type { Goals } from "../../types/goals";
import styles from "./HealthBars.module.scss";

interface HealthBarsProps {
  transactions: Transaction[];
  month: string;
  goals: Goals;
}

const bars: { label: string; group: TransactionGroup }[] = [
  { label: "Despesas fixas", group: "despesa_fixa" },
  { label: "Despesas variáveis", group: "despesa_variavel" },
];

export function HealthBars({ transactions, month, goals }: HealthBarsProps) {
  const [openGroup, setOpenGroup] = useState<TransactionGroup | null>(null);
  const [openCategory, setOpenCategory] = useState<string | null>(null);

  if (openCategory) {
    const transactionList = getCategoryTransactions(
      transactions,
      month,
      openCategory,
    );

    return (
      <section className={styles.transactions}>
        <button
          className={styles.transactionBackButton}
          type="button"
          onClick={() => setOpenCategory(null)}
        >
          Voltar
        </button>

        <TransactionList transactions={transactionList} title={openCategory} />
      </section>
    );
  }

  if (openGroup) {
    const categories = getCategories(transactions, month, openGroup);

    return (
      <section className={styles.categoryHealthBars}>
        <button
          className={styles.categoryBackButton}
          type="button"
          onClick={() => setOpenGroup(null)}
        >
          Voltar
        </button>
        {categories.map((category) => (
          <HealthBar
            onSelect={() => setOpenCategory(category)}
            key={category}
            label={category}
            goal={goals[category] ?? 0}
            spent={getSpentInMonth(transactions, month, openGroup, category)}
            average={getMonthlyAverage(
              transactions,
              month,
              openGroup,
              category,
            )}
          />
        ))}
      </section>
    );
  }

  return (
    <section className={styles.healthBars}>
      {bars.map((bar) => (
        <HealthBar
          key={bar.group}
          label={bar.label}
          spent={getSpentInMonth(transactions, month, bar.group)}
          average={getMonthlyAverage(transactions, month, bar.group)}
          onSelect={() => setOpenGroup(bar.group)}
        />
      ))}
    </section>
  );
}
