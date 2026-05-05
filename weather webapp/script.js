const apiKey = "b9ddf2040d20b9dfe505316662e91b5e";
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

async function checkWeather(city) {
    if (!city) return;

    //  API URL
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?units=metric&q=${city}&appid=${apiKey}`;
    
    try {
        const response = await fetch(apiUrl);

        if (response.status == 404) {
            document.getElementById("error").style.display = "block";
            document.getElementById("weatherBody").style.display = "none";
        } else {
            const data = await response.json();

            // UI Update 
            document.getElementById("cityName").innerHTML = data.name;
            document.getElementById("temp").innerHTML = Math.round(data.main.temp) + "°C";
            document.getElementById("humidity").innerHTML = data.main.humidity + "%";
            document.getElementById("wind").innerHTML = data.wind.speed + " km/h";

            // Icon change 
            const iconCode = data.weather[0].icon;
            document.getElementById("weatherIcon").src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

            // Display 
            document.getElementById("weatherBody").style.display = "block";
            document.getElementById("error").style.display = "none";
        }
    } catch (err) {
        console.error("Network error or invalid key:", err);
    }
}

// Button Click Event
searchBtn.addEventListener("click", () => {
    checkWeather(cityInput.value);
});

// Enter Key Event
cityInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        checkWeather(cityInput.value);
    }
});