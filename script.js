const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const errorMsg = document.getElementById("errorMsg");

const weatherResult = document.getElementById("weatherResult");
const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");

searchBtn.addEventListener("click", async function () {

    if (cityInput.value.trim() === "") {
        errorMsg.textContent = "Please enter a city name";
        weatherResult.style.display = "none";
        return;
    }

    errorMsg.textContent = "";

    const city = cityInput.value;
    const apiKey = "b10b243e941ca8a07f92fbf8687529ee";

    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
        );

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        if (data.main.temp >= 20) {
            condition.textContent =
                data.weather[0].description + " , Warm Weather";
        } else {
            condition.textContent =
                data.weather[0].description + " , Cold Weather";
        }
    
    
        weatherResult.style.display = "block";
        cityName.textContent = data.name;
        temperature.textContent = `${data.main.temp}°C`;
        

    } catch (error) {
        errorMsg.textContent = "City not found. Please try again.";
        weatherResult.style.display = "none";
    }
});