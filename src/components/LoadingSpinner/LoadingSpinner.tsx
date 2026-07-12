// Loading spinner component.

import styles from "./LoadingSpinner.module.scss";

interface LoadingSpinnerProps {
  /** Optional text to display below the spinner. */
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
