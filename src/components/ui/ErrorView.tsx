import { Box, Card, Text } from '@chakra-ui/react'
import { InfoIcon } from '@chakra-ui/icons'

type Props = {
  errorMessage: string
}

const ErrorView = ( { errorMessage }: Props ) => {
  return (
    <Card
      p="6"
      borderRadius="14"
      bg="blue.50"
      borderColor="blue.200"
      display="flex"
      flexDir="row"
      alignItems="center"
      gap="3"
    >
      <InfoIcon color="blue.600" boxSize="5" />
      <Box>
        <Text fontSize="0.95rem" fontWeight="600" color="gray.800">
          { errorMessage }
        </Text>
      </Box>
    </Card>
  )
}

export default ErrorView
