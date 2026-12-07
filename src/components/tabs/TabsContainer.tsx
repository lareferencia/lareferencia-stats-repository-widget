import React, { Suspense, useState } from "react";
import { TFunction } from "i18next";

import { Box, Card, TabPanel, TabPanels } from "@chakra-ui/react";
import { Tabs, TabList, Tab } from "@chakra-ui/react";

const GeneralTab = React.lazy(() => import("./general/GeneralTab"));
const ByCountryTab = React.lazy(() => import("./by-country/ByCountryTab"));

import {
  EventLabels,
  ScopeLabels,
  Statistics,
} from "../../interfaces/stadistics.interface";

import Loading from "../ui/Loading";
import { Repository } from "../../interfaces/repository.interface";
import { HelpTab } from "./help/HelpTab";

// Types definition of the props passed to the component ChartsContainer
type TabsContainerProps = {
  data: Statistics;
  scopeLabels: ScopeLabels;
  eventLabels: EventLabels;
  t: TFunction;
  selectedRepository: Repository;
  startDate: Date;
  endDate: Date;
  setRefresh: (refresh: boolean) => void;
  setStartDate: (date: Date) => void;
  setEndDate: (date: Date) => void;
  onPresetSelect: () => void;
  refresh: boolean;
  dataEndDate?: Date;
};

const TabsContainer = ({
  data,
  scopeLabels,
  eventLabels,
  t,
  selectedRepository,
  startDate,
  endDate,
  setRefresh,
  setStartDate,
  setEndDate,
  onPresetSelect,
  refresh,
  dataEndDate
}: TabsContainerProps) => {
  // State to manage the active scope level, Default value is 'ALL'
  const [activeScope, setActiveScope] = useState("ALL");
  const [isByCountryLoaded, setIsByCountryLoaded] = useState(false);
  const [tabIndex, setTabIndex] = useState(0);

  const handleTabIndexChange = (index: number) => {
    if (index === 1) {
      setIsByCountryLoaded(true);
    }
    setTabIndex(index);
  };
  
  return (
    <>
      {/* General and by country TABS */}
      <Tabs colorScheme="teal" onChange={handleTabIndexChange}>
        <Card mb={4} borderRadius="14" overflow="hidden">
          <TabList
            px={3}
            pt={1}
            borderBottom="none"
            display="flex"
            justifyContent="space-between"
          >
            <Box display="flex" gap={1}>
              <Tab
                color="gray.600"
                _selected={{ color: "teal.500", borderColor: "teal.500", fontWeight: "700" }}
                _focusVisible={{ boxShadow: "none" }}
                fontWeight={`${tabIndex === 0 ? "700" : "600"}`}
                py={3}
              >
                {t("general")}
              </Tab>
              <Tab
                color="gray.600"
                _selected={{ color: "teal.500", borderColor: "teal.500", fontWeight: "700" }}
                _focusVisible={{ boxShadow: "none" }}
                fontWeight={`${tabIndex === 1 ? "700" : "600"}`}
                py={3}
              >
                {t("byCountry")}
              </Tab>
              <Tab
                color="gray.600"
                _selected={{ color: "teal.500", borderColor: "teal.500", fontWeight: "700" }}
                _focusVisible={{ boxShadow: "none" }}
                fontWeight={`${tabIndex === 2 ? "700" : "600"}`}
                py={3}
              >
                {t("help")}
              </Tab>
            </Box>
          </TabList>
        </Card>
        <TabPanels>
          {/* General tab */}
          {/* Dashboard data header */}
          <TabPanel p={0}>
            <GeneralTab
              data={data}
              scopeLabels={scopeLabels}
              eventLabels={eventLabels}
              activeScope={activeScope}
              setActiveScope={setActiveScope}
              t={t}
              tabIndex={tabIndex}
              setStartDate={setStartDate}
              setEndDate={setEndDate}
              onPresetSelect={onPresetSelect}
              setRefresh={setRefresh}
              refresh={refresh}
              startDate={startDate}
              dataEndDate={dataEndDate}
            />
          </TabPanel>

          {/* By country tab */}
          <TabPanel p={0}>
            {isByCountryLoaded ? (
              <Suspense fallback={<Loading />}>
                <ByCountryTab
                startDate={startDate}
                endDate={endDate}
                  tabIndex={tabIndex}
                  eventLabels={eventLabels}
                  t={t}
                  selectedRepository={selectedRepository}
                />
              </Suspense>
            ) : (
              <Box>Click the tab to load content</Box>
            )}
          </TabPanel>

          {/* Help tab */}
          <TabPanel p={6} bgColor="white" borderRadius="14px" border="1px solid" borderColor="gray.300">
            <HelpTab/>
          </TabPanel>
        </TabPanels>
      </Tabs>
    </>
  );
};

export default TabsContainer;
