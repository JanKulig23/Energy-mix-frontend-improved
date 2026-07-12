"use client";

// Energy Mix Dashboard — displays 3 pie charts (today + 2 days)
// with loading and error states using TanStack Query.

import { useEnergyMix } from "@/hooks/useEnergyMix";
import { EnergyPieChart } from "@/components/EnergyPieChart/EnergyPieChart";
import { LoadingSpinner } from "@/components/LoadingSpinner/LoadingSpinner";
import { ErrorMessage } from "@/components/ErrorMessage/ErrorMessage";
import { useTranslations } from "next-intl";
import styles from "./EnergyMixDashboard.module.scss";

export function EnergyMixDashboard() {
  const { data, isLoading, error, refetch } = useEnergyMix();
  const t = useTranslations("Dashboard");

  return (
    <section
      id="energy-mix-section"
      className={styles.section}
      aria-labelledby="energy-mix-title"
    >
      <div className={styles.sectionHeader}>
        <div>
          <h2 id="energy-mix-title" className={styles.sectionTitle}>
            {t("title")}
          </h2>
          <p className={styles.sectionDescription}>
            {t("description")}
          </p>
        </div>
      </div>

      {isLoading && <LoadingSpinner text={t("loading")} />}

      {error && (
        <ErrorMessage
          message={error.message}
          onRetry={() => refetch()}
          id="energy-mix-error"
        />
      )}

      {data && (
        <div className={styles.grid}>
          {data.map((dayData, index) => (
            <EnergyPieChart
              key={dayData.date}
              dayData={dayData}
              index={index}
            />
          ))}
        </div>
      )}
    </section>
  );
}
