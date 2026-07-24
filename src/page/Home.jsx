import Header from "../components/header";
import HeroSection from "../components/hero-section";
import { getData, hourlyForecast } from "../api/weather-data";
import { useEffect, useState } from "react";
import { conditionImages } from "../components/WeatherImages";
import HourlyForecast from "../components/hourly-forecast";

const Home = () => {
  const [data, setData] = useState("");
  const [search, setSearch] = useState();
  const fetchData = async () => {
    const response = await getData("gobi");
    // console.log(response);
    setData(response);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const input = await getData(search);
    setData(input);
  };

  const weatherImage = conditionImages[data && data.current.condition.text];

  // const HourlyForecast = async(e) => {
  //   const futureData = await hourlyForecast(data);
  //   setData(futureData)
  //   // console.log(response);
  // };
  // console.log('data', data)

  return (
    <>
      <div
        className="min-h-screen"
        style={{
          backgroundImage: `url(${weatherImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="min-h-screen bg-black/20 backdrop-blur-[2px] border border-white/20 shadow-2xl">
          <Header handleSubmit={handleSubmit} setSearch={setSearch} />
          <HeroSection data={data} />
          <HourlyForecast data={data} />
        </div>
      </div>
    </>
  );
};

export default Home;
