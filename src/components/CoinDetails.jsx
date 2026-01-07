import { Badge, Box, Button, Container, HStack, Img, Progress, Radio, RadioGroup, Stat, StatArrow, StatHelpText, StatLabel, StatNumber, Text, VStack } from '@chakra-ui/react';
import React, { useEffect, useState } from 'react'
import { useParams } from "react-router-dom";
import Loader from './Loader';
import axios from 'axios';
import { server } from '..';
import ErrorComponent from './ErrorComponent';
import Chart from './Chart';

const CoinDetails = () => {
  const params = useParams()
  const [coin, setCoin] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [currency, setCurrency] = useState("inr");
  const [days, setDays] = useState("1");
  const [chartArray, setChartArray] = useState([]);


  const currencySymbol =
    currency === "inr" ? "₹" : currency === "eur" ? "€" : "$";

  const btns = [
    { label: "24h", value: "1" },
    { label: "7d", value: "7" },
    { label: "14d", value: "14" },
    { label: "30d", value: "30" },
    { label: "60d", value: "60" },
    { label: "200d", value: "200" },
    { label: "365d", value: "365" },
    { label: "max", value: "max" },
  ];


  const switchChartStats = (value) => {
    setDays(value);
  };




  useEffect(() => {
    const fetchCoin = async () => {
      try {
        const { data } = await axios.get(`${server}/coins/${params.id}`);
        setCoin(data);
      } catch (error) {
        setError(false);
      } finally {
        setLoading(false);
      }
    };

    fetchCoin();
  }, [params.id]);


  useEffect(() => {
    const fetchChart = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get(
          `${server}/coins/${params.id}/market_chart?vs_currency=${currency}&days=${days}`
        );
        setChartArray(data.prices);
      } catch (error) {
        setError(false);
      } finally {
        setLoading(false);
      }
    };

    fetchChart();
  }, [params.id, currency, days]);



  if (error) return <ErrorComponent message={"Error While Fetching Coin"} />


  return (
    <Container maxW={"container.xl"} px={{ base: "2", md: "4" }}>

      {
        loading ? <Loader /> : (
          <>
            <Box
              w="full"
              h={{ base: "260px", md: "420px" }}
              borderWidth="1"
              position="relative"
            >
              <Chart
                arr={chartArray}
                currency={currencySymbol}
                days={days}
              />
            </Box>


            <HStack p={"4"} overflowX={"auto"}>

              {btns.map((btn) => (
                <Button
                  key={btn.value}
                  onClick={() => switchChartStats(btn.value)}
                >
                  {btn.label}
                </Button>
              ))}



            </HStack>

            <RadioGroup value={currency} onChange={setCurrency} p={"8"}>
              <HStack spacing={"4"}>
                <Radio value={"inr"}>INR</Radio>
                <Radio value={"usd"}>USD</Radio>
                <Radio value={"eur"}>EUR</Radio>
              </HStack>
            </RadioGroup>

            <VStack spacing={"4"} p={"16"} alignItems={"flex-start"}>
              <Text fontSize={"sm"} alignSelf={"center"} opacity={"0.7"}>
                Last Updated On {Date().split("G")[0]}
              </Text>

              <Img
                src={coin?.image?.large}
                w={"16"}
                h={"16"}
                objectFit={"contain"}
              />

              <Stat>
                <StatLabel>{coin.name}</StatLabel>
                <StatNumber>
                  {currencySymbol}
                  {coin?.market_data?.current_price?.[currency] ?? "N/A"}
                </StatNumber>

                <StatHelpText>
                  <StatArrow
                    type={
                      coin?.market_data?.price_change_percentage_24h > 0
                        ? "increase"
                        : "decrease"
                    }
                  />
                  {coin?.market_data?.price_change_percentage_24h}%

                </StatHelpText>
              </Stat>

              <Badge fontSize={"2xl"} bgColor={"blackAlpha.800"} color={"white"}>
                {`#${coin.market_cap_rank}`}
              </Badge>

              <CustomBar
                high={coin?.market_data?.high_24h?.[currency]}
                low={coin?.market_data?.low_24h?.[currency]}
                current={coin?.market_data?.current_price?.[currency]}
              />


              <Box w={"full"} p={"4"}>

                <Iteam
                  tittle={"Max supply"}
                  value={coin?.market_data?.max_supply ?? "N/A"}
                />

                <Iteam
                  tittle={"Circulating supply"}
                  value={coin?.market_data?.circulating_supply ?? "N/A"}
                />

                <Iteam
                  tittle={"Market cap"}
                  value={
                    coin?.market_data?.market_cap?.[currency]
                      ? `${currencySymbol}${coin.market_data.market_cap[currency]}`
                      : "N/A"
                  }
                />

                <Iteam
                  tittle={"All Time Low"}
                  value={
                    coin?.market_data?.atl?.[currency]
                      ? `${currencySymbol}${coin.market_data.atl[currency]}`
                      : "N/A"
                  }
                />

                <Iteam
                  tittle={"All Time High"}
                  value={
                    coin?.market_data?.ath?.[currency]
                      ? `${currencySymbol}${coin.market_data.ath[currency]}`
                      : "N/A"
                  }
                />

              </Box>


            </VStack>
          </>
        )
      }
    </Container>
  )
}

const Iteam = ({ tittle, value }) => (
  <HStack justifyContent={"space-between"} w={"full"} my={"4"}>
    <Text fontFamily={"Bebas Neue"} letterSpacing={"widest"}>{tittle}</Text>
    <Text>{value}</Text>
  </HStack>
)


const CustomBar = ({ high, low, current }) => {

  // safety checks
  if (
    high === undefined ||
    low === undefined ||
    current === undefined ||
    high === low
  ) {
    return null;
  }

  const percentage =
    ((Number(current) - Number(low)) /
      (Number(high) - Number(low))) * 100;

  // clamp between 0–100
  const safePercentage = Math.min(
    100,
    Math.max(0, percentage)
  );

  return (
    <VStack w="full">
      <Progress
        value={safePercentage}
        colorScheme="green"
        size="sm"
        w="full"
        borderRadius="md"
      />

      <HStack justifyContent="space-between" w="full">
        <Badge colorScheme="red">{low}</Badge>
        <Text fontSize="sm">24H Range</Text>
        <Badge colorScheme="green">{high}</Badge>
      </HStack>
    </VStack>
  );
};






export default CoinDetails;