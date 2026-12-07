import { Box } from "@chakra-ui/react";
import { useEffect, useRef } from "react";
import * as echarts from "echarts";

import { ByCountryStats } from "../../../../interfaces/byCountry.interface";
import { ProcessedData } from "../../../../interfaces/processed-data.interface";

import { TFunction } from "i18next";
import { processRawData } from "../../../../utils/process-raw-data";

interface PieChartProps {
  data: ByCountryStats;
  tabIndex: number;
  setCountry: (country: ProcessedData | undefined) => void;
  t: TFunction;
}

const PieChart = ({ data, tabIndex, setCountry, t }: PieChartProps) => {
  const chartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const myChart = echarts.init(chartRef.current!);

    if (chartRef.current) {
      const pieData = processRawData(data).filter(
        (country) => country.name !== "xx"
      );
      if (pieData.length === 0) return;
      setCountry(pieData[0]);

      const pieDataWithFullNames = pieData.map((country) => {
        return {
          ...country,
          name: country.name
        };
      });
      

      const option = {
        textStyle: {
          fontFamily:
            'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        },
        color: [
          "#173c5c",
          "#2f6f9f",
          "#207a64",
          "#d59a2a",
          "#406797",
          "#286b58",
          "#bc7921",
          "#6296b8",
          "#4ea08b",
          "#e2ae45",
        ],
        tooltip: {
          trigger: "item",
        },
        series: [
          {
            name: t("pie-chart-title"),
            type: "pie",
            radius: ["45%", "88%"],
            avoidLabelOverlap: true,
            itemStyle: {
              borderRadius: 8,
              borderColor: "#ffffff",
              borderWidth: 2,
            },
            label: {
              show: true,
              fontWeight: "600",
              color: "#17212b",
              fontSize: 12,
            },
            emphasis: {
              label: {
                show: true,
                fontWeight: "bold",
                fontSize: 15,
              },
            },
            data: pieDataWithFullNames,
          },
        ],
      };

      const handleResize = () => {
        if (myChart) myChart.resize();
      };
      window.addEventListener("resize", handleResize);

      option && myChart.setOption(option);
      setEventHandlers(myChart);

      return () => {
        window.removeEventListener("resize", handleResize);
        myChart.dispose();
      };
    }
  }, [tabIndex, data, t, setCountry]);

  const setEventHandlers = (myChart: echarts.EChartsType) => {
    myChart.on("mouseover", (event) => {
      setCountry(event.data as any);
    });
  };

  return (
    <Box my={2}>
      <Box id="pie-chart" ref={chartRef} height="420px"></Box>
    </Box>
  );
};

export default PieChart;