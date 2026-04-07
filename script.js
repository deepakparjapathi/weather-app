function getWeather() {
      const city = document.getElementById("cityInput").value.trim();
      const apiKey = "0257cc00bdd241efa9f152131251211";

      if (city === "") {
        alert("Please enter a city name!");
        return;
      }

      const url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=yes`;

      fetch(url)
        .then(response => response.json())
        .then(data => {
          if (data.error) {
            document.getElementById("cityName").textContent = "City not found!";
            document.getElementById("temperature").textContent = "";
            document.getElementById("condition").textContent = "";
            return;
          }

          document.getElementById("cityName").textContent = `${data.location.name}, ${data.location.country}`;
          document.getElementById("temperature").textContent = `🌡 Temperature: ${data.current.temp_c}°C`;
          document.getElementById("condition").textContent = `☁ Condition: ${data.current.condition.text}`;
        })
        .catch(error => {
          console.error("Error fetching weather data:", error);
          alert("Something went wrong. Please try again later.");
        });
    }