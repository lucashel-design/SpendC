import { formatEuro } from "../../utils/formatEuro";
import styles from "./HealthBar.module.scss";

interface HealthBarProps {
  label: string;
  spent: number;
  average: number;
  onSelect?: () => void;
}

export function HealthBar({ label, spent, average, onSelect }: HealthBarProps) {
  const ratio = average > 0 ? spent / average : 0;
  const fill = Math.min(ratio, 1) * 100;
  const isFull = ratio >= 1;

  return (
    <button className={styles.healthBar} type="button" onClick={onSelect} >
      <span className={styles.healthBarTitle}>{label}</span>
      <span className={styles.track}>
        <span
          className={`${styles.fill} ${isFull ? styles.negative : styles.positive}`}
          style={{ width: `${fill}%` }}
        />
      </span>
      <span className={styles.barTotal}>
        {formatEuro(spent)} / {formatEuro(average)}
      </span>
    </button>
  );
}