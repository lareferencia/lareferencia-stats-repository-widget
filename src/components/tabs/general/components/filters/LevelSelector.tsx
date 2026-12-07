import { ChevronDownIcon } from "@chakra-ui/icons";
import {
  Button,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
} from "@chakra-ui/react";
import { ScopeLabels } from "../../../../../interfaces/stadistics.interface";

interface LevelSelectorProps {
  scopeLabels: ScopeLabels;
  activeScope: string;
  setActiveScope: (scope: string) => void;
}

export const LevelSelector = ({
  scopeLabels,
  activeScope,
  setActiveScope,
}: LevelSelectorProps) => {
  return (
    <Menu>
      <MenuButton
        as={Button}
        size="sm"
        variant="outline"
        borderColor="gray.300"
        color="gray.800"
        rightIcon={<ChevronDownIcon />}
      >
        {scopeLabels[activeScope as keyof ScopeLabels]}
      </MenuButton>
      <MenuList borderRadius="14px" borderColor="gray.300" shadow="md">
        {scopeLabels &&
          Object.keys(scopeLabels).map((scope) => (
            <MenuItem
              key={scope}
              borderRadius="9px"
              fontSize="sm"
              color="gray.800"
              fontWeight={activeScope === scope ? "700" : "500"}
              onClick={() => setActiveScope(scope)}
            >
              {scopeLabels[scope as keyof ScopeLabels]}
            </MenuItem>
          ))}
      </MenuList>
    </Menu>
  );
};
