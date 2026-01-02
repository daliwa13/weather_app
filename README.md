# Weather App
Simple weather app depicting current weather.
If allowed it access to location data, it will display the weather in your place after loading.
Apart from that the app allows to search particular city and displays current weather in it.

## Setup
In order for the app to work, you need to provide your own APIket to OpenWeather. You can obtain one for free after signing up to [OpenWeather API](https://openweathermap.org/).
You can run the app on the web or locally on your machine. The app will request the API key when you start it.

If you run the app localy, you can also put your API key in index.html script tag of ID="API_KEY". That way the app will not ask for the input each time you refresh the page.

## Tech Stack
- HTML5
- CSS3
- Javascript ES6
- [OpenWeather API](https://openweathermap.org/)

## Resources
Created with help from:
- [video tutorial from GreatStack](https://youtu.be/MIYQR-Ybrn4?si=9N-PVzkP6ssuDOv4)
- [video tutorial from developedbyed](https://www.youtube.com/watch?v=wPElVpR1rwA)

## To do
- encapsulate the functions in IIFE
- create option to change from Celcius to Fahrenheit degrees
- add API key verification
- create simple backend server and .env with your key to ensure online accesibility without obtaining personal APIkey for every user.