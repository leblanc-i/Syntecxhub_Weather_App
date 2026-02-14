const result = document.getElementById("result");
const form = document.querySelector("form");
const input = document.querySelector("input");

// Api key must be hided in the real project.
const API_KEY = "bd286beef9cc9956f3a3ddcdf9134b24";
let weatherData = null;
let timer;

async function fetchWeather(city) {
    if (!city || !city.trim()) return;

    try {
        const res = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city.trim())}&units=metric&lang=en&appid=${API_KEY}`
        );
        const data = await res.json();

        if (data.cod !== 200) throw new Error("Please enter the right Name in the input !");

        weatherData = data;
    } catch (error) {
        weatherData = null;
        result.innerHTML = `<h1>${error.message}</h1>`;
        document.body.style.background = "";
    }
}

function setCityWeatherBackground(city, weather) {
    const cityBg = {
        paris: ["#74ebd5", "#ACB6E5"],
        london: ["#bdc3c7", "#2c3e50"],
        tokyo: ["#fbc2eb", "#a6c1ee"],
        default: ["#f0f8ff", "#87ceeb"]
    };

    let bgColors = cityBg[city.toLowerCase()] || cityBg.default;

    if (weather) {
        const main = weather.weather[0].main.toLowerCase();
        if (main.includes("rain")) bgColors = ["#000428", "#004e92"];
        else if (main.includes("cloud")) bgColors = ["#bdc3c7", "#2c3e50"];
        else if (main.includes("clear")) bgColors = ["#f0f8ff", "#87ceeb"];
    }

    document.body.style.background = `linear-gradient(to top, ${bgColors[0]}, ${bgColors[1]})`;
}

function weatherDisplay() {
    if (!weatherData) return;

    setCityWeatherBackground(weatherData.name, weatherData);

    result.innerHTML = `
        <div class="card">
            <h2>${weatherData.name}</h2>
            <p class="temperature">🌡️ ${weatherData.main.temp} °C</p>
            <p>💧 Humidity : ${weatherData.main.humidity}%</p>
            <p>💨 Wind : ${weatherData.wind.speed} m/s</p>
            <p>${weatherData.weather[0].description}</p>
            <img src="https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png" alt="weather icon">
        </div>
    `;
}

input.addEventListener("input", (e) => {
    clearTimeout(timer);
    timer = setTimeout(async () => {
        await fetchWeather(e.target.value);
        weatherDisplay();
    }, 500);
});

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    await fetchWeather(input.value);
    weatherDisplay();
});
