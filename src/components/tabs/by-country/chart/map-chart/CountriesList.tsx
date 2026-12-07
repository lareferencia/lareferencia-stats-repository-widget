import { Badge, Box, Divider, Text } from "@chakra-ui/react";
import { formatNumber } from "../../../../../utils";

import { useEffect, useState } from "react";
import { getCountriesByRegionSelected } from "./utils/getCountriesByRegionSelected";
import Loading from "../../../../ui/Loading";
import { TFunction } from "i18next";
import { ProcessedData } from "../../../../../interfaces";

type Props = {
  regionSelected: string;
  processedData: ProcessedData[];
  t: TFunction;
};

type CountryList = {
  name: string;
  value: number;
};

export const CountriesList = ({ regionSelected, processedData, t }: Props) => {
  const [countriesToShow, setCountriesToShow] = useState<CountryList[]>();

  useEffect(() => {
    const countryiesToShow = getCountriesByRegionSelected(
      regionSelected,
      processedData
    ).map((country) => ({
      name: country.name,
      value: country.downloads + country.views + country.outlinks,
    }));

    setCountriesToShow(countryiesToShow);
  }, [regionSelected]);

  return (
    <>
      {!countriesToShow ? (
        <Loading />
      ) : (
        <>
          <Box as="ul" mt="6" display="flex" flexDir="column" gap="2.5">
            <Text as="span" fontWeight="750" fontSize="1.1rem" color="gray.800">
              {t("total-events-by-country")}
            </Text>
            <Divider my="1" borderColor="gray.200" />

            {countriesToShow.map((country) => (
              <Box
                key={country.name}
                fontWeight="600"
                fontSize="0.9rem"
                as="li"
                listStyleType="none"
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                py="1"
              >
                <Badge
                  bg="gray.100"
                  color="gray.800"
                  fontSize="0.85rem"
                  borderRadius="7px"
                  px="2.5"
                  py="0.5"
                >
                  {country.name}
                </Badge>
                <Text as="span" fontWeight="700" color="teal.500">
                  {formatNumber(country.value)}
                </Text>
              </Box>
            ))}
          </Box>
        </>
      )}
    </>
  );
};
