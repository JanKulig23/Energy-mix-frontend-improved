"use client";

// Charging Result Component — Displays the optimal charging window

import type { OptimalChargingWindow } from "@/types";
import { formatShortDateTime } from "@/utils/formatters";
import { useTranslations } from "next-intl";
import { CheckCircle } from "lucide-react";
import styles from "./ChargingResult.module.scss";

interface ChargingResultProps {
  result: OptimalChargingWindow;
}

export function ChargingResult({ result }: ChargingResultProps) {
  const t = useTranslations("ChargingResult");

  return (
    <div
      className={styles.resultCard}
      role="region"
      aria-label="Optimal charging window result"
    >
      <div className={styles.resultHeader}>
        <span className={styles.resultIcon} aria-hidden="true">
          <CheckCircle size={24} color="#10b981" />
        </span>
        <h3 className={styles.resultTitle}>{t("title")}</h3>
      </div>

      <div className={styles.resultGrid}>
        <div className={styles.resultItem}>
          <span className={styles.resultLabel}>{t("start")}</span>
          <span className={styles.resultValue}>
            {formatShortDateTime(result.startTime)}
          </span>
        </div>

        <div className={styles.resultItem}>
          <span className={styles.resultLabel}>{t("end")}</span>
          <span className={styles.resultValue}>
            {formatShortDateTime(result.endTime)}
          </span>
        </div>

        <div className={styles.resultItem}>
          <span className={styles.resultLabel}>{t("cleanEnergy")}</span>
          <span className={styles.percentageHighlight}>
            {result.cleanEnergyPercentage.toFixed(1)}%
          </span>
        </div>
      </div>
    </div>
  );
}
