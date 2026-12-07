import { useEffect, useState } from "react";
import { formatNumber } from "../../../../utils";

import { Box, Card, Grid, Text } from "@chakra-ui/react";
import { Tooltip } from "@chakra-ui/react";
import { InfoIcon } from "@chakra-ui/icons";

import { FaRegEye } from "react-icons/fa";
import { LiaFileDownloadSolid } from "react-icons/lia";
import { GiClick } from "react-icons/gi";
import { IoFunnel } from "react-icons/io5";
import { MdNumbers } from "react-icons/md";

import {
  EventLabels,
  LevelBucket,
  ScopeLabels,
  Statistics,
} from "../../../../interfaces/stadistics.interface";
import { DEFAULT_EVENTS_LABELS_KEYS } from "../../../../config";
import { TFunction } from "i18next";

type PanelTitle = "views" | "downloads" | "outlinks" | "conversions";

type GeneralPanelsProps = {
  data: Statistics;
  scopeLabels: ScopeLabels;
  activeScope: string;
  eventLabels: EventLabels;
  t: TFunction;
};

export const GeneralPanels = ({
  data,
  eventLabels,
  activeScope,
  t,
}: GeneralPanelsProps) => {
  const [scopeData, setScopeData] = useState<LevelBucket[]>(
    data.level.buckets.filter((bucket) => bucket.key === activeScope)
  );

  useEffect(() => {
    const totalData: LevelBucket[] = [
      {
        key: "ALL",
        doc_count: 0,
        views: { value: data.views.value },
        outlinks: { value: data.outlinks.value },
        downloads: { value: data.downloads.value },
        conversions: { value: data.conversions.value },
      },
    ];
    const scopeData = data.level.buckets.filter(
      (bucket) => bucket.key === activeScope
    );
    activeScope === "ALL" ? setScopeData(totalData) : setScopeData(scopeData);
  }, [activeScope]);

  const panels = [
    {
      title: DEFAULT_EVENTS_LABELS_KEYS.V,
      label: eventLabels[DEFAULT_EVENTS_LABELS_KEYS.V as keyof EventLabels],
      value: data.views.value,
      icon: <FaRegEye />,
      color: "purple.500",
      iconBg: "purple.50",
    },
    {
      title: DEFAULT_EVENTS_LABELS_KEYS.D,
      label: eventLabels[DEFAULT_EVENTS_LABELS_KEYS.D as keyof EventLabels],
      value: data.downloads.value,
      icon: <LiaFileDownloadSolid />,
      color: "blue.500",
      iconBg: "blue.50",
    },
    {
      title: DEFAULT_EVENTS_LABELS_KEYS.O,
      label: eventLabels[DEFAULT_EVENTS_LABELS_KEYS.O as keyof EventLabels],
      value: data.outlinks.value,
      icon: <GiClick />,
      color: "orange.600",
      iconBg: "orange.50",
    },
    {
      title: DEFAULT_EVENTS_LABELS_KEYS.C,
      label: eventLabels[DEFAULT_EVENTS_LABELS_KEYS.C as keyof EventLabels],
      value: data.conversions.value,
      icon: <IoFunnel />,
      color: "teal.500",
      iconBg: "teal.50",
    },
  ];

  return (
    <Box>
      {scopeData.map((bucket: LevelBucket, index) => (
        <Grid
          key={index}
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
              <Grid gap="1">
                <Box display="flex" alignItems="center" gap="1.5">
                  <Text
                    as="span"
                    fontWeight="600"
                    color="gray.600"
                    fontSize="0.875rem"
                  >
                    Total
                  </Text>
                  <Tooltip label={t("tooltip-general-panel")} fontSize="sm">
                    <InfoIcon fontSize="12px" color="teal.500" />
                  </Tooltip>
                </Box>
                <Text
                  as="span"
                  fontWeight="760"
                  fontSize="1.75rem"
                  letterSpacing="-0.03em"
                  lineHeight="1.2"
                  color="teal.500"
                >
                  {formatNumber(
                    bucket.downloads.value +
                    bucket.views.value +
                    bucket.outlinks.value
                  )}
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
              >
                <MdNumbers />
              </Box>
            </Box>
          </Card>

          {/* Event panels */}
          {panels.map((panel, index) => (
            <Card padding="4" shadow="sm" borderRadius="14" key={index}>
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="flex-start"
              >
                <Grid gap="1">
                  <Text
                    as="span"
                    fontWeight="600"
                    color="gray.600"
                    fontSize="0.875rem"
                  >
                    {panel.label}
                  </Text>
                  <Text
                    as="span"
                    fontWeight="760"
                    fontSize="1.75rem"
                    letterSpacing="-0.03em"
                    lineHeight="1.2"
                    color={panel.color}
                  >
                    {formatNumber(bucket[panel.title as PanelTitle].value)}
                  </Text>
                </Grid>
                <Box
                  p="2.5"
                  bg={panel.iconBg}
                  color={panel.color}
                  borderRadius="10px"
                  fontSize="1.15rem"
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                >
                  {panel.icon}
                </Box>
              </Box>
            </Card>
          ))}
        </Grid>
      ))}
    </Box>
  );
};
