"use client";

// Charging Optimizer — allows the user to select a charging duration
// (1–6 hours) and find the optimal time window.
// Uses React Hook Form, Zod validation, and TanStack Query.

import { useChargingOptimizer } from "@/hooks/useChargingOptimizer";
import { ChargingResult } from "@/components/ChargingResult/ChargingResult";
import { LoadingSpinner } from "@/components/LoadingSpinner/LoadingSpinner";
import { ErrorMessage } from "@/components/ErrorMessage/ErrorMessage";
import { chargingHoursSchema } from "@/validation/schemas";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import styles from "./ChargingOptimizer.module.scss";

const formSchema = z.object({
  hours: chargingHoursSchema,
});

type FormData = z.infer<typeof formSchema>;

export function ChargingOptimizer() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: { hours: 3 },
  });

  const hours = watch("hours");
  const { data, isLoading, error, calculate } = useChargingOptimizer();
  const t = useTranslations("Optimizer");

  const onSubmit = (formData: FormData) => {
    calculate(formData.hours);
  };

  return (
    <section
      id="charging-optimizer-section"
      className={styles.section}
      aria-labelledby="charging-optimizer-title"
    >
      <h2 id="charging-optimizer-title" className={styles.sectionTitle}>
        {t("title")}
      </h2>
      <p className={styles.sectionDescription}>{t("description")}</p>

      <div className={styles.formCard}>
        <form onSubmit={handleSubmit(onSubmit)} aria-label={t("durationLabel")}>
          <div className={styles.inputGroup}>
            <div className={styles.field}>
              <label htmlFor="hours-slider" className={styles.label}>
                {t("durationLabel")}{" "}
                <span className={styles.labelHint}>{t("durationHint")}</span>
              </label>

              <div className={styles.hoursDisplay}>
                {hours} <span className={styles.hoursUnit}>{t("hoursUnit", { count: hours })}</span>
              </div>

              <input
                id="hours-slider"
                type="range"
                min={1}
                max={6}
                step={1}
                {...register("hours", { valueAsNumber: true })}
                className={styles.slider}
                aria-valuemin={1}
                aria-valuemax={6}
                aria-valuenow={hours}
                aria-valuetext={`${hours} ${t("hoursUnit", { count: hours })}`}
              />

              <div className={styles.sliderLabels}>
                {[1, 2, 3, 4, 5, 6].map((tick) => (
                  <span
                    key={tick}
                    className={`${styles.sliderTick} ${
                      tick === hours ? styles.sliderTickActive : ""
                    }`}
                  >
                    {tick} h
                  </span>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className={styles.submitButton}
              disabled={isLoading}
              id="find-optimal-window"
            >
              {isLoading ? t("buttonLoading") : t("buttonIdle")}
            </button>
          </div>
        </form>

        {isLoading && (
          <div className={styles.resultWrapper}>
            <LoadingSpinner text={t("loading")} />
          </div>
        )}

        {errors.hours && (
          <div className={styles.resultWrapper}>
            <ErrorMessage message={errors.hours.message as string} variant="inline" />
          </div>
        )}

        {error && !errors.hours && (
          <div className={styles.resultWrapper}>
            <ErrorMessage message={error} variant="inline" />
          </div>
        )}

        {data && !isLoading && (
          <div className={styles.resultWrapper}>
            <ChargingResult result={data} />
          </div>
        )}
      </div>
    </section>
  );
}
