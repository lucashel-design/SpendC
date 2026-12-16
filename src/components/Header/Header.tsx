import styles from "./Header.module.scss";

interface HeaderProps {
  selectedMonth: string;
  updatedOn: string;
}

export function Header({ selectedMonth, updatedOn }: HeaderProps) {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>{selectedMonth}</h1>
      <p className={styles.lastUpdate}>Última Atualização: {updatedOn}</p>
    </header>
  );
}
