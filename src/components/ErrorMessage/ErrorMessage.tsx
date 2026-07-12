// Reusable error message component.
//
// Two variants:
//   "card"   — full card with icon and optional retry button
//   "inline" — compact message bar

import { AlertTriangle } from "lucide-react";
import styles from "./ErrorMessage.module.scss";

interface ErrorMessageProps {
  /** Error message to display. */
  message: string;
  /** Optional retry handler. Shows a "Retry" button when provided. */
  onRetry?: () => void;
  /** Display variant. Default: "card". */
  variant?: "card" | "inline";
  /** Optional id for testing. */
  id?: string;
}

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
