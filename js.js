const apiUrl = "https://api.openweathermap.org/data/2.5/weather?&appid=937c7bc0502931c0d18bd985dcbbc058&units=metric&q=";
const btn = document.querySelector(".info button");
const inp = document.querySelector(".info input");
const weatherIcon = document.querySelector(".weather-icon")

async function getWeather(city) {
    const response = await fetch(apiUrl + city);
    if (response.status == "404") {
        document.querySelector(".total").style.display = "none"
        document.querySelector(".error").style.display = "block";
    }
    else {
        const data = await response.json();
        console.log(data);
        document.querySelector(".city").innerText = data.name;
        document.querySelector(".country").innerText = data.sys.country;
        document.querySelector(".temp").innerText = data.main.temp + "°c";
        document.querySelector(".weather").innerText = data.weather[0].main;
        document.querySelector(".humidityval").innerText = data.main.humidity + "%";


        if (data.weather[0].main == "Clouds") {
            weatherIcon.src = "image/cloud.png"
        }
        else if (data.weather[0].main == "Clear") {
            weatherIcon.src = "image/sun.png"
        }
        else if (data.weather[0].main == "Drizzle") {
            weatherIcon.src = "image/cloudy1.png"
        }
        else if (data.weather[0].main == "Humidity") {
            weatherIcon.src = "image/humidity1.png"
        }
        else if (data.weather[0].main == "Mist") {
            weatherIcon.src = "image/mist1.png"
        }
        else if (data.weather[0].main == "Rain") {
            weatherIcon.src = "image/rain1.png"
        }
        else if (data.weather[0].main == "Snow") {
            weatherIcon.src = "image/snow.png"
        }
        else if (data.weather[0].main == "Wind") {
            weatherIcon.src = "image/wind.png"
        }
        document.querySelector(".total").style.display = "block"
        document.querySelector(".error").style.display = "none";
    }
}

btn.addEventListener("click", () => {


    getWeather(inp.value);

})

