import { ChevronDownIcon } from "@chakra-ui/icons";
import {
  Box,
  Button,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
} from "@chakra-ui/react";
import { TFunction, i18n } from "i18next";
import { GrLanguage } from "react-icons/gr";

type Props = {
  i18n: i18n;
  t: TFunction;
};
const LangSelector = ({ i18n, t }: Props) => {
  const languagues = ["es", "en", "pt"];

  const changeLanguage = (lang: string) => {
    i18n.changeLanguage(lang);
  };

  return (
    <Box display="flex" alignItems="center" gap="1.5" color="gray.700">
      <GrLanguage />
      <Menu>
        <MenuButton
          as={Button}
          size="sm"
          variant="outline"
          borderColor="gray.300"
          color="gray.800"
          rightIcon={<ChevronDownIcon />}
        >
          {t(i18n.language)}
        </MenuButton>
        <MenuList borderRadius="14px" borderColor="gray.300" shadow="md">
          {languagues.map((lang) => (
            <MenuItem
              key={lang}
              borderRadius="9px"
              fontSize="sm"
              fontWeight={i18n.language === lang ? "700" : "500"}
              onClick={() => changeLanguage(lang)}
            >
              {t(lang)}
            </MenuItem>
          ))}
        </MenuList>
      </Menu>
    </Box>
  );
};

export default LangSelector;
