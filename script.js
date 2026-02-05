function getWeather() {
    const location = document.getElementById("locationInput").value;

    if (location === "") {
        alert("Please enter a city name");
        return;
    }

    const apiKey = "37689dc0a51d4e97b96144916261601";
    
    // Multiple API for parallel calls
    const currentWeatherUrl = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}&aqi=yes`;
    const forecastUrl = `http://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${location}&days=3`;
    const astronomyUrl = `http://api.weatherapi.com/v1/astronomy.json?key=${apiKey}&q=${location}`;

    
    document.getElementById("weatherResult").innerHTML = `
        <div class="placeholder">
            <h2>Loading...</h2>
            <p>Fetching weather data...</p>
        </div>
    `;

    // Parallel API calls using Promise.all
    Promise.all([
        fetch(currentWeatherUrl).then(res => res.json()),
        fetch(forecastUrl).then(res => res.json()),
        fetch(astronomyUrl).then(res => res.json())
    ])
    .then(([currentData, forecastData, astronomyData]) => {
        const date = new Date().toDateString();
        
        // Extract astronomy data
        const sunrise = astronomyData.astronomy.astro.sunrise;
        const sunset = astronomyData.astronomy.astro.sunset;
        
        // Extract forecast data
        const tomorrow = forecastData.forecast.forecastday[1];
        const dayAfter = forecastData.forecast.forecastday[2];

        document.getElementById("weatherResult").innerHTML = `
            <div class="city">${currentData.location.name}, ${currentData.location.country}</div>
            <div class="date">${date}</div>

            <div class="temp">${currentData.current.temp_c}°C</div>
            <div class="condition">${currentData.current.condition.text}</div>

            <div class="info">
                <div>💧 Humidity<br>${currentData.current.humidity}%</div>
                <div>🌬 Wind<br>${currentData.current.wind_kph} km/h</div>
            </div>

            <div class="info" style="margin-top: 15px;">
                <div>🌅 Sunrise<br>${sunrise}</div>
                <div>🌇 Sunset<br>${sunset}</div>
            </div>

            <div style="margin-top: 25px; text-align: left;">
                <h3 style="font-size: 16px; margin-bottom: 12px;">3-Day Forecast</h3>
                <div class="info" style="flex-direction: column; gap: 10px;">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span>Tomorrow</span>
                        <span>${tomorrow.day.maxtemp_c}° / ${tomorrow.day.mintemp_c}°</span>
                        <span>${tomorrow.day.condition.text}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span>${new Date(dayAfter.date).toLocaleDateString('en-US', {weekday: 'short'})}</span>
                        <span>${dayAfter.day.maxtemp_c}° / ${dayAfter.day.mintemp_c}°</span>
                        <span>${dayAfter.day.condition.text}</span>
                    </div>
                </div>
            </div>
        `;
    })
    .catch((error) => {
        console.error("Error fetching weather:", error);
        document.getElementById("weatherResult").innerHTML = `
            <div class="placeholder">
                <h2>❌ Error</h2>
                <p>City not found or network error</p>
            </div>
        `;
    });
}


document.getElementById("locationInput")?.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        getWeather();
    }
});