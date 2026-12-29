"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import ChartTable from "./chart-table";

const SERIES_COLORS = ["#23805a", "#c97a08"];
const TICK = { fill: "var(--muted)", fontSize: 12 };
const compactFormat = new Intl.NumberFormat("en", { notation: "compact" });

function formatMonth(month, style = "short") {
  return new Date(`${month}-01T00:00:00Z`).toLocaleDateString("en-GB", {
    month: style,
    timeZone: "UTC",
    ...(style === "long" && { year: "numeric" }),
  });
}

/**
 * Columns per month. data: [{ month: "2026-01", ...values }],
 * series: [{ key, label }] with at most two entries that share one unit.
 */
export default function MonthlyChart({ label, data, series, formatValue = String }) {
  const isEmpty = data.every((row) => series.every(({ key }) => !row[key]));
  if (isEmpty) {
    return <p className="py-16 text-center text-muted">No activity in the last six months.</p>;
  }

  return (
    <figure>
      <div className="h-60" role="img" aria-label={`${label}, last six months. Values are in the table below.`}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barGap={2} margin={{ top: 8, right: 0, bottom: 0, left: -8 }}>
            <CartesianGrid vertical={false} stroke="var(--separator)" />
            <XAxis
              dataKey="month"
              tickFormatter={(month) => formatMonth(month)}
              tick={TICK}
              tickLine={false}
              axisLine={{ stroke: "var(--border)" }}
            />
            <YAxis
              allowDecimals={false}
              tickFormatter={(value) => compactFormat.format(value)}
              tick={TICK}
              tickLine={false}
              axisLine={false}
              width={52}
            />
            <Tooltip
              cursor={{ fill: "var(--surface-secondary)" }}
              labelFormatter={(month) => formatMonth(month, "long")}
              formatter={(value, name) => [formatValue(value), name]}
              itemStyle={{ color: "var(--foreground)" }}
              contentStyle={{
                borderRadius: 12,
                borderColor: "var(--border)",
                background: "var(--surface)",
              }}
            />
            {series.length > 1 && (
              <Legend
                itemSorter={null}
                iconType="circle"
                iconSize={8}
                formatter={(name) => <span className="text-sm text-foreground">{name}</span>}
              />
            )}
            {series.map(({ key, label: name }, index) => (
              <Bar
                key={key}
                dataKey={key}
                name={name}
                fill={SERIES_COLORS[index]}
                maxBarSize={24}
                radius={[4, 4, 0, 0]}
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
      <ChartTable
        label={label}
        headers={["Month", ...series.map((item) => item.label)]}
        rows={data.map((row) => [
          formatMonth(row.month, "long"),
          ...series.map(({ key }) => formatValue(row[key])),
        ])}
      />
    </figure>
  );
}
