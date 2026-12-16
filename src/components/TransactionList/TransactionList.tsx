import type { Transaction } from "../../types/transaction";
import styles from "./TransactionList.module.scss";
import { formatEuro } from "../../utils/formatEuro";

interface TransactionListProps {
  transactions: Transaction[];
  title: string;
}

function normalizeDate(date: string): string {
  return new Date(date).toLocaleDateString("pt-BR", {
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
