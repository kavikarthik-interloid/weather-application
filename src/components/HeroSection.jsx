import { MdLocationOn } from "react-icons/md";

const HeroSection = ({ data }) => {
  // console.log(data)
  // console.log('data', data)
  const details = data.location;
  const current = data.current;
  // console.log(details)
  return (
    <>
      {details && current && (
        <div>
        <div className="flex">
            <MdLocationOn className="relative top-1"/> 
          <h2 className="align-center"> {details.name}</h2>
          </div>
          <div className="flex flex-col">
          <span>Region:{details.region}</span>
          <span>Country : {details.country}</span>
          </div>
          <div className="flex flex-col">
          <span> Temperature : {current.temp_c}<span className="relative bottom-1 text-xs">°C</span> </span>
          <span> Pressure : {current.pressure_in}</span>
          <span> LocalTime : {details.localtime} </span>
          <span> TimeZone : {details.tz_id}</span>
          </div>
          <div className="flex gap-1">
            <span>lat: {details.lat}</span>
            <span>lon: {details.lon}</span>
          </div>
          <ul>
            <li>{current.condition.text}</li>
            <img
              src={`https:${current.condition.icon}`}
              alt={current.condition.text}
            />
          </ul>
          <div className="flex flex-col">
          <span>Humanity : {current.humidity}</span>
          <span>UV : {current.uv}</span>
          <span> wind : {current.wind_kph} Kph </span>
          <span> Visibilty : {current.vis_km} km</span>
          </div>
        </div>
      )}
    </>
  );
};

export default HeroSection;
