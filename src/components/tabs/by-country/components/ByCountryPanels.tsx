import { Box, Card, Grid, Text } from "@chakra-ui/react";
import { Tooltip } from "@chakra-ui/react";
import { InfoIcon } from "@chakra-ui/icons";
import { formatNumber } from "../../../../utils";

import { FaRegEye } from "react-icons/fa";
import { LiaFileDownloadSolid } from "react-icons/lia";
import { GiClick } from "react-icons/gi";
import { IoFunnel } from "react-icons/io5";
import { MdNumbers } from "react-icons/md";
import { EventLabels } from "../../../../interfaces/stadistics.interface";
import { TFunction } from "i18next";
import { ProcessedData } from "../../../../interfaces";

import countries from "i18n-iso-countries";
import enLocale from "i18n-iso-countries/langs/en.json";

countries.registerLocale(enLocale);

type Props = {
  country: ProcessedData;
  eventLabels: EventLabels;
  t: TFunction;
};

const iconMap = {
  views: <FaRegEye />,
  downloads: <LiaFileDownloadSolid />,
  outlinks: <GiClick />,
  conversions: <IoFunnel />,
};

const styleMap: Record<keyof EventLabels, { color: string; bg: string }> = {
  views: { color: "purple.500", bg: "purple.50" },
  downloads: { color: "blue.500", bg: "blue.50" },
  outlinks: { color: "orange.600", bg: "orange.50" },
  conversions: { color: "teal.500", bg: "teal.50" },
};

export const ByCountryPanels = ({ country, eventLabels, t }: Props) => {
  return (
    <Box>
      <Grid
        gridTemplateColumns={{
          base: "repeat(1, minmax(0px, 1fr))",
          md: "repeat(2, minmax(0px, 1fr))",
          lg: "repeat(5, minmax(0px, 1fr))",
        }}
        gap="3"
      >
        {/* Total panel */}
        <Card padding="4" shadow="sm" borderRadius="14">
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="flex-start"
          >
            <Grid gap="1" minW="0">
              <Box display="flex" alignItems="center" gap="1.5">
                <Text as="span" fontWeight="600" color="gray.600" fontSize="0.875rem">
                  { t("country") }
                </Text>
                <Tooltip
                  label={t("tooltip-by-country-panel")}
                  fontSize="sm"
                >
                  <InfoIcon fontSize="12px" color="teal.500" />
                </Tooltip>
              </Box>
              <Text
                as="span"
                fontWeight="760"
                fontSize="1.35rem"
                letterSpacing="-0.02em"
                lineHeight="1.3"
                color="teal.500"
                overflow="hidden"
                whiteSpace="nowrap"
                isTruncated
              >
                {country.name}
              </Text>
            </Grid>
            <Box
              p="2.5"
              bg="teal.50"
              color="teal.500"
              borderRadius="10px"
              fontSize="1.15rem"
              display="flex"
              alignItems="center"
              justifyContent="center"
              flexShrink={0}
            >
              <MdNumbers />
            </Box>
          </Box>
        </Card>

        {/* Event panels */}
        {Object.keys(eventLabels).map((label, index) => {
          const key = label as keyof EventLabels;
          const style = styleMap[key] || { color: "teal.500", bg: "teal.50" };
          return (
            <Card padding="4" shadow="sm" borderRadius="14" key={index}>
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="flex-start"
              >
                <Grid gap="1">
                  <Text as="span" fontWeight="600" fontSize="0.875rem" color="gray.600">
                    {eventLabels[key]}
                  </Text>
                  <Text
                    as="span"
                    fontWeight="760"
                    fontSize="1.75rem"
                    letterSpacing="-0.03em"
                    lineHeight="1.2"
                    color={style.color}
                  >
                    {formatNumber(country[key] ?? 0)}
                  </Text>
                </Grid>
                <Box
                  p="2.5"
                  bg={style.bg}
                  color={style.color}
                  borderRadius="10px"
                  fontSize="1.15rem"
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                >
                  {iconMap[key]}
                </Box>
              </Box>
            </Card>
          );
        })}
      </Grid>
    </Box>
  );
};
