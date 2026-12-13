
const weatherData = {
    Cairo: {
        country: "Egypt",
        temperature: 28,
        condition: "Sunny",
        feelsLike: 30,
        humidity: 45,
        wind: 12,
        visibility: 10,
        pressure: 1012,
        icon: "☀️",

        hourly: [
            ["09:00 AM", "☀️", 25],
            ["12:00 PM", "🌤️", 28],
            ["03:00 PM", "☀️", 30],
            ["06:00 PM", "🌥️", 26],
            ["09:00 PM", "🌙", 23]
        ],

        weekly: [
            ["Monday", "☀️", "Sunny", "29° / 21°"],
            ["Tuesday", "🌤️", "Partly Cloudy", "27° / 20°"],
            ["Wednesday", "🌧️", "Rainy", "24° / 18°"],
            ["Thursday", "☀️", "Sunny", "30° / 22°"],
            ["Friday", "🌥️", "Cloudy", "26° / 19°"]
        ]
    },

    London: {
        country: "UK",
        temperature: 16,
        condition: "Cloudy",
        feelsLike: 14,
        humidity: 70,
        wind: 18,
        visibility: 8,
        pressure: 1008,
        icon: "☁️",

        hourly: [
            ["09:00 AM", "☁️", 14],
            ["12:00 PM", "🌥️", 16],
            ["03:00 PM", "🌧️", 15],
            ["06:00 PM", "☁️", 13],
            ["09:00 PM", "🌙", 11]
        ],

        weekly: [
            ["Monday", "☁️", "Cloudy", "17° / 11°"],
            ["Tuesday", "🌧️", "Rainy", "15° / 10°"],
            ["Wednesday", "🌥️", "Partly Cloudy", "18° / 12°"],
            ["Thursday", "☁️", "Cloudy", "16° / 9°"],
            ["Friday", "🌧️", "Rainy", "14° / 8°"]
        ]
    },

    Paris: {
        country: "France",
        temperature: 21,
        condition: "Partly Cloudy",
        feelsLike: 22,
        humidity: 55,
        wind: 10,
        visibility: 9,
        pressure: 1015,
        icon: "🌤️",

        hourly: [
            ["09:00 AM", "🌤️", 18],
            ["12:00 PM", "☀️", 21],
            ["03:00 PM", "🌤️", 23],
            ["06:00 PM", "☁️", 19],
            ["09:00 PM", "🌙", 16]
        ],

        weekly: [
            ["Monday", "☀️", "Sunny", "23° / 15°"],
            ["Tuesday", "🌤️", "Partly Cloudy", "22° / 14°"],
            ["Wednesday", "☁️", "Cloudy", "19° / 13°"],
            ["Thursday", "☀️", "Sunny", "24° / 16°"],
            ["Friday", "🌧️", "Rainy", "18° / 12°"]
        ]
    },

    Tokyo: {
        country: "Japan",
        temperature: 24,
        condition: "Rainy",
        feelsLike: 23,
        humidity: 82,
        wind: 15,
        visibility: 6,
        pressure: 1005,
        icon: "🌧️",

        hourly: [
            ["09:00 AM", "🌧️", 22],
            ["12:00 PM", "🌧️", 24],
            ["03:00 PM", "☁️", 23],
            ["06:00 PM", "🌥️", 21],
            ["09:00 PM", "🌙", 19]
        ],

        weekly: [
            ["Monday", "🌧️", "Rainy", "25° / 19°"],
            ["Tuesday", "☁️", "Cloudy", "24° / 18°"],
            ["Wednesday", "🌤️", "Partly Cloudy", "26° / 20°"],
            ["Thursday", "🌧️", "Rainy", "22° / 17°"],
            ["Friday", "☀️", "Sunny", "27° / 21°"]
        ]
    }
};


// HTML Elements
const citySearch = document.getElementById("citySearch");
const searchBtn = document.getElementById("searchBtn");


// Update Hourly Forecast
function updateHourly(hourly) {
    const container = document.getElementById("hourlyForecast");

    container.innerHTML = "";

    hourly.forEach(item => {
        container.innerHTML += `
            <div class="hour-card">
                <p>${item[0]}</p>
                <span>${item[1]}</span>
                <h3>${item[2]}°</h3>
            </div>
        `;
    });
}


// Update Weekly Forecast
function updateWeekly(weekly) {
    const container = document.getElementById("weeklyForecast");

    container.innerHTML = "";

    weekly.forEach(day => {
        container.innerHTML += `
            <div class="day-row">
                <span>${day[0]}</span>
                <span>${day[1]}</span>
                <span>${day[2]}</span>
                <strong>${day[3]}</strong>
            </div>
        `;
    });
}


function updateWeather(city) {
    const data = weatherData[city];
    const errorMessage = document.getElementById("errorMessage");

    if (!data) {
        errorMessage.textContent =
            "City not found. Try Cairo, London, Paris or Tokyo.";
        errorMessage.classList.add("show");
        return;
    }

    errorMessage.classList.remove("show");

    document.getElementById("cityName").textContent =
        `${city}, ${data.country}`;

    document.getElementById("temperature").textContent =
        `${data.temperature}°`;

    document.getElementById("condition").textContent =
        data.condition;

    document.getElementById("feelsLike").textContent =
        `Feels like ${data.feelsLike}°`;

    document.querySelector(".weather-icon").textContent = data.icon;

    document.getElementById("humidity").textContent =
        `${data.humidity}%`;

    document.getElementById("wind").textContent =
        `${data.wind} km/h`;

    document.getElementById("visibility").textContent =
        `${data.visibility} km`;

    document.getElementById("pressure").textContent =
        `${data.pressure} hPa`;

    updateHourly(data.hourly);
    updateWeekly(data.weekly);
}


// Search City
function searchCity() {
    const city = citySearch.value.trim();

    if (city === "") {
        alert("Please enter a city name.");
        return;
    }

    const formattedCity =
        city.charAt(0).toUpperCase() + city.slice(1).toLowerCase();

    updateWeather(formattedCity);
}

searchBtn.addEventListener("click", searchCity);

citySearch.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        searchCity();
    }
});


// Current Date
const today = new Date();

document.getElementById("currentDate").textContent =
    today.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric"
    });
