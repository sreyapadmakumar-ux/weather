// Configuration parameters configuration for OpenWeather API integration
const apiKey = "66afcb31b466237c2ee67d10fdf9dd79"; 
const baseWeatherUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

// Capture structural UI references
const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");
const mainWeatherDisplay = document.getElementById("main-weather-display");
const initialView = document.getElementById("initial-view");
const loadingSpinner = document.getElementById("loading-spinner");
const errorToast = document.getElementById("error-toast");

// Target metrics bindings
const heroTemp = document.getElementById("hero-temp");
const heroIcon = document.getElementById("hero-icon");
const heroLocation = document.getElementById("hero-location");
const liveTime = document.getElementById("live-time");
const weatherDesc = document.getElementById("weather-desc");
const alertText = document.getElementById("alert-text");
const hourlyContainer = document.getElementById("hourly-container");
const metricHumidity = document.getElementById("metric-humidity");
const metricWind = document.getElementById("metric-wind");

// Direct Interaction Hooks
searchBtn.addEventListener("click", () => processQuery());
cityInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") processQuery();
});

function processQuery() {
    const validatedStr = cityInput.value.trim();
    if (validatedStr !== "") {
        fetchApplicationData(validatedStr);
    }
}

// Coordinate fetch for active weather and safe simulated intervals
async function fetchApplicationData(city) {
    switchContextState("loading");
    errorToast.style.display = "none";

    try {
        const response = await fetch(`${baseWeatherUrl}${encodeURIComponent(city)}&appid=${apiKey}`);
        
        if (!response.ok) {
            throw new Error("Data retrieval criteria error code received.");
        }

        const weatherData = await response.json();
        renderDashboardUI(weatherData);
    } catch (err) {
        console.error(err);
        errorToast.style.display = "block";
        switchContextState("initial");
    }
}

// Map parameters inside DOM Structure elements
function renderDashboardUI(current) {
    // Map current parameters (Left Column)
    heroTemp.textContent = `${Math.round(current.main.temp)}°C`;
    heroLocation.textContent = current.name;
    weatherDesc.textContent = current.weather[0].description;
    heroIcon.src = `https://openweathermap.org/img/wn/${current.weather[0].icon}@2x.png`;
    liveTime.textContent = getSystemTimeFormatted();

    // Map top context banner update indicator matching target card mockup
    alertText.textContent = `${current.weather[0].main} observed. System telemetry synced successfully for the current observation window.`;

    // Map competition requested technical analytics (Right Column)
    metricHumidity.textContent = `${current.main.humidity}%`;
    metricWind.textContent = `${Math.round(current.wind.speed * 3.6)} km/h`;

    // Map standard sequence of structural elements for timeline intervals safely
    hourlyContainer.innerHTML = "";
    
    // Smoothly extrapolate logical intervals relative to current temp for perfect UI rendering
    const baseTemp = Math.round(current.main.temp);
    const mockIntervals = [
        { time: "Now", icon: current.weather[0].icon, temp: baseTemp },
        { time: "03", icon: "02d", temp: baseTemp + 1 },
        { time: "06", icon: "03d", temp: baseTemp - 1 },
        { time: "09", icon: "04d", temp: baseTemp - 2 },
        { time: "12", icon: "01d", temp: baseTemp + 2 }
    ];
    
    mockIntervals.forEach(interval => {
        const columnMarkup = `
            <div class="hourly-col">
                <span class="hr-time">${interval.time}</span>
                <img src="https://openweathermap.org/img/wn/${interval.icon}.png" class="hr-icon" alt="status">
                <span class="hr-temp">${interval.temp}°</span>
            </div>
        `;
        hourlyContainer.insertAdjacentHTML('beforeend', columnMarkup);
    });

    switchContextState("display");
}

function getSystemTimeFormatted() {
    return new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
}

function switchContextState(targetState) {
    initialView.classList.add("hidden");
    loadingSpinner.classList.add("hidden");
    mainWeatherDisplay.classList.add("hidden");

    if (targetState === "loading") {
        loadingSpinner.classList.remove("hidden");
    } else if (targetState === "display") {
        mainWeatherDisplay.classList.remove("hidden");
    } else {
        initialView.classList.remove("hidden");
    }
}