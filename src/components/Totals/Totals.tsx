import type { MonthTotals } from "../../types/transaction";
import { formatEuro } from "../../utils/formatEuro";
import styles from "./Totals.module.scss";

interface TotalsProps {
  totals: MonthTotals;
}

export function Totals({ totals }: TotalsProps) {
  const incomeClass = totals.income >= 0 ? styles.positive : styles.negative;
  const expenseClass = totals.expense >= 0 ? styles.positive : styles.negative;
  const netClass = totals.net >= 0 ? styles.positive : styles.negative;

  return (
    <section className={styles.totals}>
      <div className={styles.totalIncome}>
        <div className={styles.container}>
          <h4>Receitas</h4>
          <p className={`${styles.totalIncomeAmount} ${incomeClass}`}>
            {formatEuro(totals.income)}
          </p>
        </div>
        <svg className={styles.svgUptrend}></svg>
      </div>
      <div className={styles.totalExpense}>
        <div className={styles.container}>
          <h4>Despesas</h4>
          <p className={`${styles.totalExpenseAmount} ${expenseClass}`}>
            {formatEuro(totals.expense)}
          </p>
        </div>
        <svg className={styles.svgDowntrend}></svg>
      </div>
      <div className={styles.totalNet}>
        <div className={styles.container}>
          <h4>Balanço</h4>
          <p className={`${styles.totalNetAmount} ${netClass}`}>
            {formatEuro(totals.net)}
          </p>
        </div>
        <svg className={styles.svgWallet}></svg>
      </div>
    </section>
  );
}
