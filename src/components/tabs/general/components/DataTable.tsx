import {
  Box,
  Button,
  Card,
  Table,
  TableContainer,
  Tbody,
  Td,
  Th,
  Thead,
  Tr,
} from "@chakra-ui/react";
import {
  EventLabels,
  ScopeLabels,
  Statistics,
} from "../../../../interfaces/stadistics.interface";
import { TFunction } from "i18next";
import { DEFAULT_EVENTS_LABELS, DEFAULT_SCOPES_KEYS } from "../../../../config";
import { useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@chakra-ui/icons";
import {
  handleDownloadCsv,
  renderValues,
} from "../utils/process-data-functions";
import { formatNumber } from "../../../../utils";

type DataTableProps = {
  data: Statistics;
  eventLabels: EventLabels;
  scopeLabels: ScopeLabels;
  activeScope: string;
  t: TFunction;
};

export const DataTable = ({
  data,
  eventLabels,
  activeScope,
  scopeLabels,
  t,
}: DataTableProps) => {
  const [pageIndex, setPageIndex] = useState(0);

  const renderHeaderList = (labels: EventLabels | ScopeLabels) => {
    const headerList = Object.keys(labels).map((label, index) => (
      <Th key={index}>
        {" "}
        {labels[label as keyof (EventLabels | ScopeLabels)]}{" "}
      </Th>
    ));
    return headerList;
  };

  return (
    <Card padding="0" shadow="sm" borderRadius="14" mt={4} overflow="hidden">
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        px="4"
        py="3"
        borderBottom="1px solid"
        borderColor="gray.200"
      >
        <Box fontWeight="750" fontSize="1rem" color="gray.800">
          {scopeLabels[activeScope as keyof ScopeLabels]}
        </Box>
        <Button
          size="sm"
          variant="outline"
          colorScheme="teal"
          onClick={() =>
            handleDownloadCsv(
              activeScope,
              data,
              t,
              scopeLabels,
              eventLabels
            )
          }
        >
          {t("csv-button")}
        </Button>
      </Box>
      <TableContainer>
        <Table variant="simple" colorScheme="gray" size="md">
          <Thead>
            <Tr>
              <Th>{t("months")}</Th>
              {activeScope === "ALL"
                ? renderHeaderList(scopeLabels)
                : renderHeaderList(eventLabels)}
            </Tr>
          </Thead>
          <Tbody>
            {[...data.time.buckets].reverse()
              .map((bucket, index) => (
                <Tr key={index} _hover={{ bg: "gray.50" }}>
                  <Td fontWeight="600">
                    {new Date(bucket.key_as_string).toLocaleString(
                      `${t("calendar-lang")}`,
                      { month: "short", year: "numeric", timeZone: "UTC" }
                    )}
                  </Td>
                  {activeScope === "ALL"
                    ? DEFAULT_SCOPES_KEYS.map((scope, index) => (
                        <Td key={index}>{renderValues(bucket, scope)}</Td>
                      ))
                    : DEFAULT_EVENTS_LABELS.map((event, index) => (
                        <Td key={index}>
                          {formatNumber(
                            bucket.level.buckets
                              .find((b) => b.key === activeScope)
                              ?.[event as keyof EventLabels]?.value ?? 0
                          )}
                        </Td>
                      ))}
                </Tr>
              ))
              .slice(10 * pageIndex, 10 * (pageIndex + 1))}
          </Tbody>
        </Table>
        {data.time.buckets.length > 10 && (
          <Box
            display="flex"
            justifyContent="center"
            py="3"
            borderTop="1px solid"
            borderColor="gray.200"
          >
            <Box display="flex" gap="1.5" alignItems="center">
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setPageIndex(pageIndex - 1)}
                isDisabled={pageIndex === 0}
              >
                <ChevronLeftIcon fontSize="1.25rem" />
              </Button>
              <Box display="flex" gap="1.5" alignItems="center">
                {Array.from(
                  { length: Math.ceil(data.time.buckets.length / 10) },
                  (_, index) => (
                    <Button
                      key={index}
                      size="sm"
                      colorScheme={pageIndex === index ? "teal" : "gray"}
                      variant={pageIndex === index ? "solid" : "outline"}
                      borderColor={pageIndex === index ? "teal.500" : "gray.300"}
                      onClick={() => setPageIndex(index)}
                    >
                      {index + 1}
                    </Button>
                  )
                )}
              </Box>

              <Button
                size="sm"
                variant="ghost"
                onClick={() => setPageIndex(pageIndex + 1)}
                isDisabled={10 * (pageIndex + 1) >= data.time.buckets.length}
              >
                <ChevronRightIcon fontSize="1.25rem" />
              </Button>
            </Box>
          </Box>
        )}
      </TableContainer>
    </Card>
  );
};
