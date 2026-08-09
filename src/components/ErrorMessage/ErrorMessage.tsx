import { AlertTriangle } from "lucide-react";
import styles from "./ErrorMessage.module.scss";

  message: string;
  onRetry?: () => void;
  variant?: "card" | "inline";
  id?: string;

export function ErrorMessage({
  message,
  onRetry,
  variant = "card",
  id,
}: ErrorMessageProps) {
  if (variant === "inline") {
    return (
      <div className={styles.errorInline} role="alert" id={id}>
        <AlertTriangle size={16} aria-hidden="true" style={{ flexShrink: 0 }} /> {message}
      </div>
    );
  }

  return (
    <div className={styles.errorCard} role="alert" id={id}>
      <span className={styles.icon} aria-hidden="true">
        <AlertTriangle size={32} />
      </span>
      <p className={styles.message}>{message}</p>
      {onRetry && (
        <button className={styles.retryButton} onClick={onRetry}>
          Retry
        </button>
      )}
    </div>
  );
}
