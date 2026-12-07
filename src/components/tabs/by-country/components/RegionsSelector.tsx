import {
  Badge,
  Box,
  Button,
} from "@chakra-ui/react";
import { TFunction } from "i18next";

type Props = {
  regions: { name: string; countries: string[] }[];
  regionSelected: string;
  setRegionSelected: (region: string) => void;
  t: TFunction;
};

const RegionsSelector = ({
  regions,
  regionSelected,
  setRegionSelected,
  t,
}: Props) => {
  const handleSelectRegion = (region: string) => {    
    setRegionSelected(region);
  };
  

  return (
    <Box display="flex" flexWrap="wrap" gap="2">
      {regions.map((region) => {
        const active = regionSelected === region.name;
        return (
          <Button
            variant={active ? "solid" : "outline"}
            colorScheme={active ? "teal" : "gray"}
            borderColor={active ? "teal.500" : "gray.300"}
            color={active ? "white" : "gray.700"}
            size="sm"
            key={region.name}
            onClick={() => handleSelectRegion(region.name)}
          >
            {t(region.name)}
            <Badge
              bg={active ? "whiteAlpha.300" : "teal.50"}
              color={active ? "white" : "teal.600"}
              ml="2"
              borderRadius="7px"
              px="2"
            >
              {region.countries.length}
            </Badge>
          </Button>
        );
      })}
    </Box>
  );
};

export default RegionsSelector;