import { TFunction } from "i18next";
import * as echarts from "echarts";

import { Box, GridItem } from "@chakra-ui/react";
import { useEffect, useRef } from "react";
// import { GeoJson } from "../../../../../interfaces/geo-json.interface";
import { regionLayout } from "./utils/regionMapPosition";
import { ProcessedData } from "../../../../../interfaces";

// import Africa from '../../../../../assets/africa.json';
// import Asia from '../../../../../assets/asia.json';
// import Europe from '../../../../../assets/europe.json';
// import NorthAmerica from '../../../../../assets/northamerica.json';
// import Oceania from '../../../../../assets/oceania.json';
// import SouthAmerica from '../../../../../assets/southamerica.json';


type Props = {
  processedData: ProcessedData[];
  t: TFunction;
  regionSelected: string;
};

const MapChart = ({ processedData, regionSelected, t }: Props) => {
  const chartRef = useRef<HTMLDivElement>(null);

  const fetchGeoJson = async (regionSelected: string, signal?: AbortSignal) => {
    try {
      const response = await fetch(`https://cdn.jsdelivr.net/gh/lareferencia/lrhw@1.0.5/dist/assets/${regionSelected}.json`, { signal });

      const geojson = await response.json();

      return geojson;
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    const myChart = echarts.init(chartRef.current);

    if (chartRef.current) {

      // const geoJsonMap = {
      //   "africa": Africa,
      //   "asia": Asia,
      //   "europe": Europe,
      //   "northamerica": NorthAmerica,
      //   "oceania": Oceania,
      //   "southamerica": SouthAmerica,
      // }

      myChart.showLoading();

      
          // const geojson = geoJsonMap[regionSelected as keyof typeof geoJsonMap];
          
          fetchGeoJson(regionSelected, controller.signal)
          .then((geojson) => {
          if (controller.signal.aborted) return;
          const showCountries = processedData.map((country) => {
            let countryName = country.name
            if (countryName.toLowerCase() === "people's republic of china") {
              countryName = "China";
            }
            return {
              name: countryName,
              value: country.downloads + country.views + country.outlinks,
            };
          });

          const maxValue = Math.max(
            ...showCountries.map((country) => country.value)
          );

          myChart.hideLoading();

          echarts.registerMap(regionSelected, geojson as any);

          const scaleLimit =
            regionLayout[regionSelected as keyof typeof regionLayout]
              .scaleLimit;
          const boundingCoords =
            regionLayout[regionSelected as keyof typeof regionLayout]
              .boundingCoords;
          const top =
            regionLayout[regionSelected as keyof typeof regionLayout].top || 0;
          const left =
            regionLayout[regionSelected as keyof typeof regionLayout].left || 0;
          const right =
            regionLayout[regionSelected as keyof typeof regionLayout].right ||
            0;
          const bottom =
            regionLayout[regionSelected as keyof typeof regionLayout].bottom ||
            0;

          const option = {
            textStyle: {
              fontFamily:
                'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
            },
            title: {
              text: t(regionSelected),
              subtext: t("total-events-of-the-country"),
              left: "right",
              textStyle: {
                color: "#17212b",
                fontWeight: 750,
              },
              subtextStyle: {
                color: "#5b6976",
              },
            },
            scaleLimit,
            tooltip: {
              trigger: "item",
              showDelay: 0,
              transitionDuration: 0.2,
            },
            boundingCoords,
            top,
            left,
            right,
            bottom,
            visualMap: {
              left: "right",
              min: 0,
              max: maxValue,
              inRange: {
                color: [
                  "#dcecf4",
                  "#bcd8e8",
                  "#93bcd6",
                  "#6296b8",
                  "#40789e",
                  "#2f6f9f",
                  "#24567c",
                  "#173c5c",
                  "#102d45",
                ],
              },
              text: ["High", "Low"],
              textStyle: {
                color: "#5b6976",
              },
              calculable: true,
            },
            toolbox: {
              show: true,
              left: "left",
              top: "top",
              feature: {
                restore: {},
                saveAsImage: {},
              },
            },
            series: [
              {
                name: regionSelected,
                type: "map",
                roam: false,
                map: regionSelected,
                aspectScale: 1,
                emphasis: {
                  label: {
                    show: true,
                  },
                },
                data: showCountries,
              },
            ],
          };

          myChart.setOption(option);
    }
);
    return () => {
      controller.abort();
      myChart.dispose();
    };
  }
  }, [regionSelected, processedData, t]);

  return (
    <GridItem w="100%" colSpan={{ base: 7, md: 4 }}>
      <Box id="map-chart" ref={chartRef} width="100%" sx={{ aspectRatio: '16/9' }}></Box>
    </GridItem>
  );
};

export default MapChart;