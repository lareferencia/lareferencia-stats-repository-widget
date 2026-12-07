import { Box } from '@chakra-ui/react';
import { MoonLoader } from 'react-spinners';


const Loading = () => {
  return (
    <Box minH="320px" py="12" display="flex" justifyContent="center" alignItems="center">
      <MoonLoader
        color="#173c5c"
        cssOverride={{}}
        size={36}
        speedMultiplier={1}
      />
    </Box>
  );
};

export default Loading
