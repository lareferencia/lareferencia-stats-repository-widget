import { Box, Card } from "@chakra-ui/react";
import { DateButtons } from "./DateButtons";
import { LevelSelector } from "./LevelSelector";
import { ScopeLabels } from "../../../../../interfaces/stadistics.interface";
import { TFunction } from "i18next";

interface FiltersProps {
  scopeLabels: ScopeLabels;
  activeScope: string;
  setActiveScope: (scope: string) => void;
  t: TFunction;
  setRefresh: (refresh: boolean) => void;
  setStartDate: (date: Date) => void;
  setEndDate: (date: Date) => void;
  onPresetSelect: () => void;
  refresh: boolean;
  startDate: Date;
  dataEndDate?: Date;
}

export const Filters = ({
  t,
  scopeLabels,
  activeScope,
  setActiveScope,
  setStartDate,
  setEndDate,
  onPresetSelect,
  setRefresh,
  refresh,
  startDate,
  dataEndDate
}: FiltersProps) => {
  return (
    <Card my="4" px="4" py="3" borderRadius="14">
      <Box display="flex" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap="3">
        <Box display="flex" alignItems="center">
          <LevelSelector
            scopeLabels={scopeLabels}
            activeScope={activeScope}
            setActiveScope={setActiveScope}
          />
        </Box>
        <DateButtons
          t={t}
          setRefresh={setRefresh}
          setStartDate={setStartDate}
          setEndDate={setEndDate}
          onPresetSelect={onPresetSelect}
          refresh={refresh}
          startDate={startDate}
          dataEndDate={dataEndDate}
        />
      </Box>
    </Card>
  );
};

