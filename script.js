async function loadWeather() {
    const city = document.getElementById("city").value.trim();
    const result = document.getElementById("result");

    if (!city) {
        result.innerHTML = "Please enter a city.";
        return;
    }

    result.innerHTML = "Loading...";

    try {
        // Geocoding: city -> coordinates
        const geoRes = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
        );
        const geoData = await geoRes.json();

        if (!geoData.results || geoData.results.length === 0) {
            result.innerHTML = "City not found.";
            return;
        }

        const { latitude, longitude, name, country } = geoData.results[0];

        // Get weather
        const weatherRes = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
        );
        const weatherData = await weatherRes.json();
        const w = weatherData.current_weather;

        result.innerHTML = `
            <h3>${name}, ${country}</h3>
            <p>🌡 Temperature: ${w.temperature}°C</p>
            <p>💨 Wind Speed: ${w.windspeed} km/h</p>
            <p>🌤 Weather Code: ${w.weathercode}</p>
            <p>⏱ Time: ${w.time}</p>
        `;
    } catch (error) {
        result.innerHTML = "Error fetching weather data.";
    }
}
