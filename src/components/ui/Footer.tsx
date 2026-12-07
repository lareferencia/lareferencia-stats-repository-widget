import { Box, Card, Image, Text } from "@chakra-ui/react";
import footerLogo from "../../assets/logo-la-referencia.png";


export const Footer = () => {
  return (
    <Card px="4" py="3" shadow="sm" borderRadius="14">
      <Box display="flex" alignItems="center" justifyContent="space-between" gap="3">
        <Text as="span" fontSize="0.85rem" fontWeight="600" color="gray.600">
          Servicio provisto por
        </Text>
        <Image src={footerLogo} alt="LA Referencia" h="28px" objectFit="contain" />
      </Box>
    </Card>
  );
};
