import { useEffect, useRef } from "react";

import * as echarts from "echarts";

import { Card } from "@chakra-ui/react";
import { TFunction } from "i18next";
import { EventLabels, ScopeLabels, Statistics } from "../../../../interfaces/stadistics.interface";
import { DEFAULT_EVENTS_LABELS, DEFAULT_EVENTS_LABELS_KEYS, DEFAULT_SCOPES_KEYS } from "../../../../config";
import { setColor } from "../../../../utils";
import { processDataForScope } from "./utils/processDataForScope";


type StackedBarProps = {
  data: Statistics;
  scopeLabels: ScopeLabels;
  eventLabels: EventLabels;
  activeScope: string;
  setActiveScope: (value: string) => void;
  t: TFunction;
  tabIndex: number;
};

const scopeEvents = DEFAULT_EVENTS_LABELS;
const scopes: string[] = DEFAULT_SCOPES_KEYS;

const StackedBarChart = ({
  data,
  scopeLabels,
  eventLabels,
  activeScope,
  t,
  tabIndex,
}: StackedBarProps) => {
  const chartRef = useRef<HTMLDivElement>(null);

  
  useEffect(() => {
    const myChart = echarts.init(chartRef.current);

    if (chartRef.current) {
      const series: any[] = [];

      if (activeScope === "ALL") {
        scopes.map((scope) => {
          if (scope === "ALL") return;

          series.push({
            name: `${scopeLabels[scope as keyof ScopeLabels]}`,
            type: "bar",
            stack: "total",
            itemStyle: { color: setColor(scope, "ALL") },
            data: processDataForScope(data, scope),
          });
        });
      } else {
        const scopesAndEvents = scopeEvents.map((event) => ({
          scope: activeScope,
          event,
        }));

        scopesAndEvents.forEach((scopeAndEvent) => {
          series.push({
            name: `${scopeLabels[scopeAndEvent.scope as keyof ScopeLabels]} - ${
              eventLabels[scopeAndEvent.event as keyof EventLabels]
            }`,
            type: `${
              scopeAndEvent.event === DEFAULT_EVENTS_LABELS_KEYS.C
                ? "line"
                : "bar"
            }`,
            yAxisIndex: scopeAndEvent.event === DEFAULT_EVENTS_LABELS_KEYS.C ? 1 : 0,
            stack: `${
              scopeAndEvent.event === DEFAULT_EVENTS_LABELS_KEYS.C
                ? ""
                : "total"
            }`,
            itemStyle: {
              color: setColor(scopeAndEvent.scope, scopeAndEvent.event),
            },
            data: processDataForScope(data, scopeAndEvent),
          });
        });
      }

      
      const xAxisData = data.time.buckets.map((entry) => {
      const date = new Date(entry.key_as_string);
      // Usar métodos UTC explícitamente
      const month = date.toLocaleString(`${t("calendar-lang")}`, { 
        month: "short", 
        timeZone: "UTC" 
      });
      const year = date.getUTCFullYear();
      return `${month} ${year}`;
    });

      if (!series || series.length < 3) return;

      const maxViews = Math.max(...series[0].data);
      const maxDownloads = Math.max(...series[1].data);
      const maxOutlinks = Math.max(...series[2].data);
      const sum = maxViews + maxDownloads + maxOutlinks;

      const option = {
        textStyle: {
          fontFamily:
            'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        },
        tooltip: {
          trigger: "axis",
          axisPointer: {
            type: "shadow",
          },
        },
        legend: {
          show: true,
          bottom: 0,
          icon: "circle",
          itemWidth: 10,
          itemHeight: 10,
          itemGap: 18,
          textStyle: {
            color: "#5b6976",
            fontSize: 12,
            fontWeight: 600,
          },
        },
        grid: {
          left: "2%",
          top: "4%",
          right: "2%",
          bottom: "12%",
          containLabel: true,
        },
        yAxis: [
          {
            type: "value",
            max: sum,
            show: true,
            splitLine: {
              lineStyle: {
                color: "#e8edf0",
              },
            },
            axisLabel: {
              color: "#5b6976",
              fontSize: 11,
            },
          },
          {
            type: "value",
            max: sum,
            name: DEFAULT_EVENTS_LABELS_KEYS.C,
            nameTextStyle: {
              fontWeight: "bold",
              fontSize: 13,
            },
            show: false,
            alignTicks: false,
            axisLine: {
              show: true,
              lineStyle: {
                color: "#2f6f9f",
              },
            },
            axisLabel: {
              formatter: "{value}",
            },
          },
        ],

        xAxis: {
          type: "category",
          data: xAxisData,
          axisLine: {
            lineStyle: {
              color: "#e1e8ed",
            },
          },
          axisTick: {
            show: false,
          },
          axisLabel: {
            color: "#5b6976",
            fontSize: 12,
          },
        },
        series: series,
      };

      const handleResize = () => {
        if (myChart) myChart.resize();
      };
      window.addEventListener("resize", handleResize);

      option && myChart.setOption(option);

      return () => {
        window.removeEventListener("resize", handleResize);
        myChart.dispose();
      };
    }
  }, [activeScope, tabIndex, data, scopeLabels, eventLabels, t]);

  return (
    <Card shadow="sm" borderRadius="14" p="6">
      {/* <DatePicker selected={startDate} onChange={(date) => setStartDate(date)} /> */}
      <div id="bar-chart" ref={chartRef} style={{ height: `500px` }}></div>
    </Card>
  );
};

export default StackedBarChart;
