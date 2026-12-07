import React, { Suspense, useState, useEffect, useMemo, useCallback, useRef } from "react";
import { repositoryWs, fetchData } from "./api/api";
import {
  DEFAULT_EMBED_FUNCTION_NAME,
  DEFAULT_TIME_UNIT,
} from "./config";

import { useTranslation } from "react-i18next";

import { Box, Card } from "@chakra-ui/react";
import Loading from "./components/ui/Loading";

const ErrorView = React.lazy(() => import("./components/ui/ErrorView"));
const TabsContainer = React.lazy(
  () => import("./components/tabs/TabsContainer")
);
const LangSelector = React.lazy(() => import("./components/ui/LangSelector"));
const RepositorySelector = React.lazy(
  () => import("./components/ui/RepositorySelector")
);

import { Statistics } from "./interfaces/stadistics.interface";
import { getEventLabels, getScopeLabels } from "./utils/scopes-and-events";
import { Repository } from "./interfaces/repository.interface";
import { DatesPicker } from "./components/ui/DatesPicker";
import { Footer } from "./components/ui/Footer";

  type WidgetConfig = {
    parameters: {
      repositories_list?: Repository[];
      default_repository?: Repository;
    };
  };

  function App() {

  
  // Translation React hook
  const { t, i18n } = useTranslation();

  // Data, loading and error states
  const [data, setData] = useState<Statistics>();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [refresh, setRefresh] = useState(false);

  // LRHW widget parameters
  const embbedFunction = DEFAULT_EMBED_FUNCTION_NAME;
  const widgetParams = (window as unknown as Record<string, WidgetConfig>)[embbedFunction];

  // Repositories list and default repository
  const repositoriesList: Repository[] = useMemo<Repository[]>(
    () => (widgetParams && widgetParams.parameters.repositories_list) || [],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const defaultRepository = useMemo<Repository>(() => (widgetParams &&
    widgetParams.parameters.default_repository) || {
    label: "seleccionar repositorio",
    value: "",
  }, []);

  const [selectedRepository, setSelectedRepository] =
    useState<Repository>(defaultRepository);

  // Initial dates based on current date (will be adjusted after first fetch via dataEndDate)
  const currentDate = new Date();
  const [startDate, setStartDate] = useState<Date>(
    new Date(Date.UTC(currentDate.getFullYear() - 1, currentDate.getMonth(), 1))
  );
  const [endDate, setEndDate] = useState<Date>(
    new Date(Date.UTC(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate()))
  );
  const [dataEndDate, setDataEndDate] = useState<Date | undefined>(undefined);
  // Tracks which repo has its dataEndDate already set — resets on repo change
  const dataEndDateRepo = useRef<string | null>(null);
  // Signal to reset DatesPicker to placeholder when a preset button is used
  const [pickerResetSignal, setPickerResetSignal] = useState(0);

  const handlePresetSelect = useCallback(() => {
    setPickerResetSignal(s => s + 1);
  }, []);

  const handleDateRangeConfirm = useCallback((start: Date, end: Date) => {
    setStartDate(start);
    setEndDate(end);
    setRefresh(r => !r);
  }, []);

  // Fetch data from API
  const fetchDataAsync = useCallback(async () => {
    if (selectedRepository.value === "") {
      setSelectedRepository(defaultRepository);
    }

    setError(false);
    setIsLoading(true);

    if (repositoriesList.length <= 0 && !defaultRepository.value) {
      setError(true);
      setErrorMessage("Error en la configuracion del widget");
      setIsLoading(false);
      return;
    }

    try {
      const resp: Statistics = await fetchData(
        repositoryWs,
        selectedRepository.value || defaultRepository.value,
        startDate,
        endDate,
        DEFAULT_TIME_UNIT
      );
      if (resp.level) {
        if (resp.level.buckets.length === 0) {
          setErrorMessage(t("no-statistics"));
          setError(true);
        } else {
          setData(resp);
          // Update dataEndDate only on the first fetch for the current repo
          const currentRepo = selectedRepository.value || defaultRepository.value;
          if (resp.time.buckets.length > 0 && dataEndDateRepo.current !== currentRepo) {
            const lastBucket = resp.time.buckets[resp.time.buckets.length - 1];
            const newDataEndDate = new Date(lastBucket.key_as_string);
            dataEndDateRepo.current = currentRepo;
            setDataEndDate(newDataEndDate);
            setEndDate(newDataEndDate);
            setStartDate(new Date(Date.UTC(newDataEndDate.getUTCFullYear(), newDataEndDate.getUTCMonth() - 11, 1)));
          }
        }
      } else {
        setErrorMessage(t("no-data"));
        setError(true);
      }
      setIsLoading(false);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  }, [selectedRepository, defaultRepository, repositoriesList, startDate, endDate, t]);

  // Fetch data on component mount and when refresh/repository changes
  useEffect(() => {
    fetchDataAsync();
  }, [refresh, selectedRepository, fetchDataAsync]);

  return (
    <Box maxW="1444px" m="auto" fontWeight="400" p="4">
      <Card
        display="flex"
        flexDir="row"
        flexWrap="wrap"
        gap="2"
        justifyContent="space-between"
        alignItems="center"
        px="4"
        py="3"
        mb="4"
        borderRadius="14"
        shadow="sm"
      >
        <Box display="flex" gap="2" flexWrap="wrap" alignItems="center">
          <RepositorySelector
            repositoriesList={repositoriesList}
            selectedRepository={selectedRepository}
            setSelectedRepository={setSelectedRepository}
            refresh={refresh}
            setRefresh={setRefresh}
          />
          <DatesPicker
            maxSelectableDate={dataEndDate}
            onDateRangeConfirm={handleDateRangeConfirm}
            refresh={refresh}
            setRefresh={setRefresh}
            resetSignal={pickerResetSignal}
            t={t}
          />
        </Box>
        <LangSelector i18n={i18n} t={t} />
      </Card>
      {!error ? (
        <Box>
          {isLoading || !data ? (
            <Loading />
          ) : (
            <Suspense fallback={<Loading />}>
              <TabsContainer
                data={data}
                t={t}
                scopeLabels={getScopeLabels(widgetParams, t)}
                eventLabels={getEventLabels(t)}
                selectedRepository={selectedRepository}
                startDate={startDate}
                endDate={endDate}
                refresh={refresh}
                setRefresh={setRefresh}
                setStartDate={setStartDate}
                setEndDate={setEndDate}
                onPresetSelect={handlePresetSelect}
                dataEndDate={dataEndDate}
              />
            </Suspense>
          )}
          <Box mt="4">
            <Footer />
          </Box>
        </Box>
      ) : (
        <Suspense fallback={<Loading />}>
          <ErrorView errorMessage={errorMessage} />
        </Suspense>
      )}
    </Box>
  );
}

export default App;
