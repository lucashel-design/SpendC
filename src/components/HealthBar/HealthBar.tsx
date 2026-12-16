import { formatEuro } from "../../utils/formatEuro";
import styles from "./HealthBar.module.scss";

interface HealthBarProps {
  label: string;
  spent: number;
  average: number;
  goal?: number;
  onSelect?: () => void;
}

export function HealthBar({ label, spent, average, goal = 0, onSelect }: HealthBarProps) {
  const ratio = average > 0 ? spent / average : 0;
  const fill = Math.min(ratio, 1) * 100;
  const isFull = ratio >= 1;

  let goalPosition = 0;
  if (goal > 0) {
    if (average > 0 && goal < average) {
      goalPosition = (goal / average) * 100;
    } else {
      goalPosition = 100;
    }
  }

  let labelShift = "0";
  if (goalPosition > 50) {
    labelShift = "-100%";
  }

  return (
    <button className={styles.healthBar} type="button" onClick={onSelect}>
      <span className={styles.healthBarTitle}>{label}</span>

      <span className={`${styles.trackArea} ${goalPosition > 0 ? styles.withGoal : ""}`}>
        <span className={styles.track}>
          <span
            className={`${styles.fill} ${isFull ? styles.negative : styles.positive}`}
            style={{ width: `${fill}%` }}
          />
        </span>

        {goalPosition > 0 && (
          <>
            <span className={styles.goalLine} style={{ left: `${goalPosition}%` }} />
            <span
              className={styles.goalLabel}
              style={{ left: `${goalPosition}%`, transform: `translateX(${labelShift})` }}
            >
              Meta: {formatEuro(goal)}
            </span>
          </>
        )}
      </span>

      <span className={styles.barTotal}>
        {formatEuro(spent)} / {formatEuro(average)}
      </span>
    </button>
  );
}