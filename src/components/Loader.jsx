import {Box,Spinner,Text} from '@chakra-ui/react';
import React from 'react'

const Loader = () => {
  return (
    <Box
      h="70vh"
      display="flex"
      justifyContent="center"
      alignItems="center"
    >
      <Spinner
        thickness="4px"
        speed="0.65s"
        emptyColor="gray.200"
        color="Alphablck.400"
        size="xl"
      />
      <Text
  fontSize="xl"
  color="Alphablack.300"
  animation="pulse 1.5s infinite"
>
  Loading Crypto Data...
</Text>

    </Box>
  );
}

export default Loader;