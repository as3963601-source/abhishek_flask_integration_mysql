//BackGround setting


 //API2 : config_unsplash.SECRET_API_KEY; // Replace with your Unsplash API key

function setBackground() {
    const city = document.getElementById("CityName").value.trim();

    if (!city) {
        alert("Please enter a city name!");
        return;
    }

    const apiUrl = `https://api.unsplash.com/photos/random?query=${encodeURIComponent(city)}`;

    fetch(apiUrl, {
        method: "GET",
        headers: {
            Authorization: `Client-ID ${"QVmHVcnos8aztrEV33VF0gk7KcFQeeaqhClJ5DF1HrM"}`
        }
    })
    .then(response => response.json())
    .then(data => {
        const imageUrl = data.urls.regular;
        document.body.style.backgroundImage = `url(${imageUrl})`;
        console.log("Image URL : "+imageUrl);
    })
    .catch(error => {
        console.error("Error fetching image:", error);
        alert("Could not load image. Try another city.");
    });
}

//End


//Main js




let weather = {
    API1 : config.SECRET_API_KEY,

    fetchWeather: function (city) {
      fetch(
        "https://api.openweathermap.org/data/2.5/weather?q=" +
          city +
          "&units=metric&appid=" +
          this.API1
         
        )
        .then((response) => {
          if (!response.ok) {
            alert("No weather found.");
            throw new Error("No weather found.");
          }
          return response.json();
        })
        .then((data) => this.displayWeather(data));
    },
    displayWeather: function (data) {
      const { name } = data;
      const { icon, description } = data.weather[0];
      const { temp, humidity } = data.main;
      const { speed } = data.wind;
      document.querySelector(".city").innerText = "Weather in " + name;
      document.querySelector(".icon").src =
        "https://openweathermap.org/img/wn/" + icon + ".png";
      document.querySelector(".description").innerText = description;
      document.querySelector(".temp").innerText = temp + "°C";
      document.querySelector(".humidity").innerText =
        "Humidity: " + humidity + "%";
      document.querySelector(".wind").innerText =
        "Wind speed: " + speed + " km/h";
      document.querySelector(".weather").classList.remove("loading");
      setBackground();
    // setting background

     
    //   document.body.style.backgroundImage =
    //     "photoUrl";
    },
    search: function () {
      this.fetchWeather(document.querySelector(".search-bar").value);
    },
  };
  document.querySelector(".search button").addEventListener("click", function () {
    weather.search();
  });
  
  document
    .querySelector(".search-bar")
    .addEventListener("keyup", function (event) {
      if (event.key == "Enter") {
        weather.search();
      }
    });
  weather.fetchWeather("Kanpur");