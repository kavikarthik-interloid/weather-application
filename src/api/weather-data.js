export const getData = async(name) => {
  try {
    const response = await fetch(
      `https://api.weatherapi.com/v1/current.json?q=${name}&key=23766dd7a0624a318ee73707262107%20`,
      {
        method: "GET",
        headers: {
          "content-type": "application/json",
          Accept: "application/json",
        },
      },
    );
    const listData = await response.json();
    // console.log(listData)
    if (!response.ok) {
      return {
        message: "failed to get Data",
      };
    }
    return listData;
  } catch (error) {
    console.log(error, "error");
  }
};

export const searchData = async (name) => {
  try {
    const response = await fetch(
      `https://api.weatherapi.com/v1/search.json?q=${name}&key=23766dd7a0624a318ee73707262107%20`,
      {
        method: "GET",
        headers: {
          "content-type": "application/json",
           Accept: "application/json",
        },
      },
    );
    const listData = await response.json();
    // console.log(listData)
    if (!response.ok) {
      return {
        message: "failed to get Data",
      };
    }
    return listData;
  } catch (error) {
    console.log(error, "error");
  }
};

export const hourlyForecast = async(name) => {
  // console.log(name, "dasda")
  try {
    const response = await fetch(
      `https://api.weatherapi.com/v1/forecast.json?q=${name}&days=1&key=23766dd7a0624a318ee73707262107%20`,
      {
        method: "GET",
        headers: {
          "content-type": "application/json",
          Accept: "application/json",
        },
      },
    );
    // console.log('response', response)
    const forecastData = await response.json();
    // console.log(forecastData)
    if (!response.ok) {
      return response;
    }
    return forecastData;
  } catch (error) {
    console.log(error, "error");
  }
};