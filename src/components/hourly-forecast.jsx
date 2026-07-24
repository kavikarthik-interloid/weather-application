import { useEffect, useState } from "react";
import { hourlyForecast } from "../api/weather-data";

const HourlyForecast = ({ data }) => {
  const [foreCastData, setForeCastData] = useState();

  const futureData = async () => {
    try {
      const response = await hourlyForecast(data && data.location.name);
      console.log(response, "response");
      if (!response) {
        return null;
      }
      setForeCastData(response);
    } catch (error) {
      console.log(error, error);
    }
  };

  useEffect(() => {
    if (!data) return;
    futureData();
  }, [data]);

  if (!foreCastData) {
    return;
  }

  const hours = foreCastData.forecast.forecastday[0].hour;
  const CurrentTime = new Date(foreCastData.location.localtime);
  // console.log('CurrentTime', CurrentTime)
  const accurateHour = CurrentTime.getHours();
  // console.log('accurateHour', accurateHour)

  const upcomingHours = hours.slice(accurateHour, accurateHour + 6);
  console.log("upcomingHours", upcomingHours);

  return (
    <section className="w-full p-4">
      <div className="w-full max-w-full relative overflow-hidden rounded-3xl bg-transparent border border-white/40 shadow-2xl p-8 mx-auto ">
        <div>
          <h1>Hourly ForeCast</h1>
          <p> condition for the next 24 hours</p>
        </div>
      {upcomingHours.map((hour) => (
        <div key={hour.time}>
          <span>{hour.condition.text}</span>
          <img src={hour.condition.icon} />
        </div>
      ))}
      </div>
    </section>
  );
};
export default HourlyForecast;
