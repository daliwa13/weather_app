let apiKey = window.__WEATHER_API_KEY;
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?&units=metric";

function ensureApiKey() {
    if (apiKey && apiKey !== "YOUR_API_KEY_HERE") {
        return;
    }

    // Ask the user for an API key when not provided.
    const userKey = prompt("Enter your OpenWeather API key:");
    if (!userKey) {
        alert("API key is required to fetch weather data.");
        throw new Error("Missing OpenWeather API key");
    }
    apiKey = userKey.trim();
}

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

window.addEventListener("load", () => {
    let long;
    let lat;

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((position) => {
            long = position.coords.longitude;
            lat = position.coords.latitude;

            checkWeatherByCoords(lat, long);
        });
    } else {
        alert("Geolocation is not supported by this browser.");
    }
});

async function checkWeatherByCoords(lat, long) {
    ensureApiKey();
    const response = await fetch(apiUrl + `&lat=${lat}&lon=${long}` + `&appid=${apiKey}`);

    if (response.status == 404) {
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";
    } else {
        let data = await response.json();
        displayData(data);
    }
};

async function checkWeatherbyCity(city) {
    ensureApiKey();
    const response = await fetch(apiUrl + `&q=${city}` + `&appid=${apiKey}`);

    if (response.status == 404) {
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";
    } else {
        let data = await response.json();
        displayData(data);
    }
};

function displayData (data) {
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = Math.round(data.wind.speed) + " km/h";

    weatherIcon.src = "https://openweathermap.org/img/wn/" + data.weather[0].icon + "@2x.png";
    document.querySelector(".weather-icon-description").innerHTML = data.weather[0].description.charAt(0).toUpperCase() + data.weather[0].description.slice(1);

    document.querySelector(".weather").style.display = "block";
    document.querySelector(".error").style.display = "none";
};

searchBtn.addEventListener('click', () => {
    checkWeatherbyCity(searchBox.value);
    searchBox.value = "";
})

searchBox.addEventListener('keyup', (event) => {
    if (event.key === "Enter") {
        checkWeatherbyCity(searchBox.value);
        searchBox.value = "";
    }
});