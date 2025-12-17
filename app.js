const apiKey = "a67d1a451bf20323a7f2f6c6059e6e25";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?&units=metric";
//              https://api.openweathermap.org/data/2.5/weather?lat=44.34&lon=10.99&appid=a67d1a451bf20323a7f2f6c6059e6e25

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
    }
});

async function checkWeatherByCoords(lat, long) {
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