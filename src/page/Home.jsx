import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import { getData } from "../api/weather-data";
import { useEffect, useState } from "react";

const Home = () => {
  const [data, setData] = useState("");
  const [search, setSearch] = useState();

  const fetchData = async () => {
    const response = await getData("gobi");
    console.log(response);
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

  return (
    <>
      <Header handleSubmit={handleSubmit} setSearch={setSearch} />
      <HeroSection data={data} />
    </>
  );
};

export default Home;
