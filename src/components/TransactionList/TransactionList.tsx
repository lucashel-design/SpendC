import type { Transaction } from "../../types/transaction";
import styles from "./TransactionList.module.scss";
import { formatEuro } from "../../utils/formatEuro";

interface TransactionListProps {
  transactions: Transaction[];
  title: string;
}

function normalizeDate(date: string): string {
  const year = Number(date.slice(0, 4));
  const month = Number(date.slice(5, 7));
  const day = Number(date.slice(8, 10));

  // new Date(year, month, day) uses local time, not UTC
  return new Date(year, month - 1, day).toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "short",
  });
}

export function TransactionList({ transactions, title, }: TransactionListProps) {
  if (transactions.length === 0) {
    return (
      <section className={styles.transactionList}>
        <h3 className={styles.title}>{title}</h3>
        <p>Sem transações este mês.</p>
      </section>
    );
  }

  return (
    <section className={styles.transactionList}>
      <h3 className={styles.title}>{title}</h3>
      <ul className={styles.list} role="list">
        {transactions.map((transaction) => (
          <li className={styles.transaction} key={transaction.id}>
            <span className={styles.transactionDate}>
              {normalizeDate(transaction.date)}
            </span>
            <span className={styles.transactionDescription}>
              {transaction.description}
            </span>
            <span className={styles.transactionValue}>
              {formatEuro(transaction.amount)}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
