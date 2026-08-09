import styles from "./LoadingSpinner.module.scss";

interface LoadingSpinnerProps {
  text?: string;
}

export function LoadingSpinner({ text = "Loading..." }: LoadingSpinnerProps) {
  return (
    <div className={styles.spinner} role="status" aria-label={text}>
      <div className={styles.ring} />
      <span className={styles.text}>{text}</span>
    </div>
  );
}
