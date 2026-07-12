"use client";

// Energy Pie Chart — displays the generation mix for a single day
// as an interactive Recharts pie chart with a custom legend.

import { useMemo, useState, useEffect } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { Leaf } from "lucide-react";
import type { DailyEnergyMix, FuelType } from "@/types";
import { FUEL_COLORS } from "@/utils/colors";
import { formatShortDate, formatPercentage } from "@/utils/formatters";
import { useTranslations } from "next-intl";
import styles from "./EnergyPieChart.module.scss";

interface EnergyPieChartProps {
  dayData: DailyEnergyMix;
  index?: number;
}

interface ChartDataEntry {
  name: string;
  value: number;
  fuel: FuelType;
  color: string;
}

function CustomTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{ payload: ChartDataEntry }>;
}) {
  if (!active || !payload?.length) return null;

  const data = payload[0].payload;
  return (
    <div
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border-primary)",
        borderRadius: "var(--radius-sm)",
        padding: "8px 12px",
        boxShadow: "var(--shadow-md)",
        fontSize: "var(--font-size-sm)",
        color: "var(--text-primary)",
      }}
    >
      <strong>{data.name}</strong>: {formatPercentage(data.value)}
    </div>
  );
}

export function EnergyPieChart({ dayData, index = 0 }: EnergyPieChartProps) {
  const tDash = useTranslations("Dashboard");
  const tPie = useTranslations("PieChart");

  const [runtimeColors, setRuntimeColors] = useState(FUEL_COLORS);

  useEffect(() => {
    const resolved = { ...FUEL_COLORS };
    const computedStyle = getComputedStyle(document.documentElement);

    for (const fuel of Object.keys(FUEL_COLORS) as FuelType[]) {
      const cssVar = `--color-${fuel}`;
      const value = computedStyle.getPropertyValue(cssVar).trim();
      if (value) resolved[fuel] = value;
    }

    setRuntimeColors(resolved);
  }, []);

  useEffect(() => {
    const observer = new MutationObserver(() => {
      const resolved = { ...FUEL_COLORS };
      const computedStyle = getComputedStyle(document.documentElement);

      for (const fuel of Object.keys(FUEL_COLORS) as FuelType[]) {
        const cssVar = `--color-${fuel}`;
        const value = computedStyle.getPropertyValue(cssVar).trim();
        if (value) resolved[fuel] = value;
      }

      setRuntimeColors(resolved);
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    return () => observer.disconnect();
  }, []);

  const chartData: ChartDataEntry[] = useMemo(() => {
    return (Object.entries(dayData.generationMix) as [FuelType, number][])
      .filter(([, value]) => value > 0)
      .sort((a, b) => b[1] - a[1])
      .map(([fuel, value]) => ({
        name: tPie(`fuels.${fuel}`),
        value,
        fuel,
        color: runtimeColors[fuel],
      }));
  }, [dayData.generationMix, runtimeColors, tPie]);

  const shortDate = formatShortDate(dayData.date);
  const dayLabel = index === 0 ? tDash("days.today") : index === 1 ? tDash("days.tomorrow") : tDash("days.dayAfter");

  const RADIAN = Math.PI / 180;
  const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }: any) => {
    // Hide labels for very small slices to avoid clutter
    if (percent < 0.05) return null;

    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text 
        x={x} 
        y={y} 
        fill="white" 
        textAnchor="middle" 
        dominantBaseline="central" 
        style={{ fontSize: "11px", fontWeight: "bold", textShadow: "0px 1px 3px rgba(0,0,0,0.8)" }}
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  return (
    <article
      className={styles.card}
      style={{ animationDelay: `${index * 100}ms` }}
      aria-label={`Energy mix for ${dayLabel}`}
    >
      <div className={styles.header}>
        <div>
          <div className={styles.dayLabel}>{dayLabel}</div>
          <div className={styles.dateLabel}>{shortDate}</div>
        </div>
        <div className={styles.cleanBadge}>
          <span className={styles.cleanIcon} aria-hidden="true">
            <Leaf size={14} />
          </span>
          {tDash("cleanEnergy", { percentage: formatPercentage(dayData.cleanEnergyPercentage).replace('%', '') })}
        </div>
      </div>

      <div className={styles.chartWrapper}>
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={90}
              dataKey="value"
              paddingAngle={2}
              animationBegin={index * 150}
              animationDuration={800}
              stroke="none"
              labelLine={false}
              label={renderCustomizedLabel}
            >
              {chartData.map((entry) => (
                <Cell
                  key={entry.fuel}
                  fill={entry.color}
                  aria-label={`${entry.name}: ${formatPercentage(entry.value)}`}
                />
              ))}
            </Pie>
            <Tooltip 
              content={<CustomTooltip />} 
              isAnimationActive={false} 
              offset={25}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className={styles.legend} role="list" aria-label={tPie("legendTitle")}>
        {chartData.map((entry) => (
          <div key={entry.fuel} className={styles.legendItem} role="listitem">
            <span
              className={styles.legendDot}
              style={{ backgroundColor: entry.color }}
              aria-hidden="true"
            />
            <span>{entry.name}</span>
            <span className={styles.legendValue}>
              {formatPercentage(entry.value)}
            </span>
          </div>
        ))}
      </div>
    </article>
  );
}
