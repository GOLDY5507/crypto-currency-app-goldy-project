import React from 'react'
import {Box, Image, Text} from '@chakra-ui/react'
import btcSrc from "../assets/btc.webp";
import {motion} from "framer-motion"

const Home = () => {
  return (
    <Box bgColor={"blackAlpha.900"} w={'full'} h={"85vh"}>

    <motion.div
  style={{ height: "80vh" }}
  animate={{
    y: [0, -20, 0],
    rotateZ: [0, 5, -5, 0],
    filter: [
      "drop-shadow(0 0 10px #bedcc9ff)",
      "drop-shadow(0 0 25px #bedcc9ff)",
      "drop-shadow(0 0 10px #bedcc9ff)",
    ],
  }}
  transition={{
    duration: 6,
    repeat: Infinity,
    ease: "easeInOut",
  }}
>

  <Image
    w="full"
    h="full"
    objectFit="contain"
    src={btcSrc}
    filter="grayscale(1)"
  />
</motion.div>


      <Text fontSize={"6xl"} 
      textAlign={"center"} 
      fontWeight={"thin"} 
      color={"whiteAlpha.700"}
      py={"8"}
      >
        Xcrypto
      </Text>
    
    </Box>
  )
}

export default Home;