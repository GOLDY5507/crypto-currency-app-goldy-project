import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { server } from "../index.js";
import { Container, Heading, VStack} from '@chakra-ui/react';
import Loader from './Loader'
import { HStack, } from "@chakra-ui/react";
import { Image } from "@chakra-ui/react";
import {Text} from  "@chakra-ui/react";
import ErrorComponent from './ErrorComponent.jsx';






const Exchanges = () => {

  const [exchanges, setExchanges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);



  useEffect(() => {

    const fetchExchanges = async () => {
     
      try {
         const { data } = await axios.get(`${server}/exchanges`, { timeout: 8000 });
      setExchanges(data);
      setLoading(false)
      } catch (error) {
        setError(true);
        setLoading(false);
      }
    };

    fetchExchanges();
  }, []);

  if(error) return <ErrorComponent message={"Error While Fetching Exchanges"} />

  return (
    <Container maxW={"container.xl"}>
      {loading ? <Loader /> : <>
        <HStack wrap={"Wrap"} justifyContent={"space-evenly"}>
          {
            exchanges.map(i => (
              <ExchangeCard name={i.name} img={i.image} rank={i.rank} url={i.url} />
            ))}

        </HStack>


      </>}
    </Container>


  );
};
const ExchangeCard = ({ name, img, rank, url }) => (
  <a href={url} target={"blank"}>
    <VStack w={"52"} shadow={"lg"} p={"8"} borderRadius={"lg"} transition={"all 0.3s"}
    m={"4"}
    css={{
      "&:hover":{
        transform:"scale(1.1)"
      }
    }}
    >
      <Image 
      src={img}
      W={"10"} 
      h={"10"} 
      objectFit={"contain"} 
      alt={"Exchange"} 
      />
      <Heading size={"md"} noOfLines={1}>
        {rank}
        </Heading>

        <Text noOfLines={1}>{name}</Text>
    </VStack>

  </a>
)

export default Exchanges;
