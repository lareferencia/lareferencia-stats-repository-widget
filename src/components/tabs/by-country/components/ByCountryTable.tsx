import {
  Box,
  Card,
  Table,
  TableContainer,
  Tbody,
  Td,
  Th,
  Thead,
  Tr,
} from "@chakra-ui/react";
import { ByCountryStats } from "../../../../interfaces/byCountry.interface";
import { EventLabels } from "../../../../interfaces/stadistics.interface";

import { TFunction } from "i18next";
import { formatNumber } from "../../../../utils";
import { processRawData } from "../../../../utils/process-raw-data";
import { DEFAULT_EVENTS_LABELS } from "../../../../config";
import { CsvButton } from "./CsvButton";

type ByCountryTableProps = {
  data: ByCountryStats;
  eventLabels: EventLabels;
  t: TFunction;
};
export const ByCountryTable = ({
  data,
  eventLabels,
  t,
}: ByCountryTableProps) => {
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
          {t("byCountry")}
        </Box>
        <CsvButton data={data} t={t} />
      </Box>
      <TableContainer>
        <Table variant="simple" colorScheme="gray" size="md">
          <Thead>
            <Tr>
              <Th>{t("country")}</Th>
              {Object.keys(eventLabels).map((label, index) => (
                <Th key={index}>{eventLabels[label as keyof EventLabels]}</Th>
              ))}
            </Tr>
          </Thead>
          <Tbody>
            {processRawData(data).map((country) => (
              <Tr key={country.name} _hover={{ bg: "gray.50" }}>
                <Td fontWeight="600">{country.name}</Td>
                {DEFAULT_EVENTS_LABELS.map((label, index) => (
                  <Td key={index}>
                    {formatNumber(country[label as keyof EventLabels] ?? 0)}
                  </Td>
                ))}
              </Tr>
            ))}
          </Tbody>
        </Table>
      </TableContainer>
    </Card>
  );
};
