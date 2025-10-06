export function showWeather(data) {
  const container = document.getElementById('weather-result');
  container.innerHTML = `
    <h2>${data.name}, ${data.sys.country}</h2>
    <p>${data.weather[0].description}</p>
    <p>🌡️ ${data.main.temp} °C</p>
    <p>💨 Viento: ${data.wind.speed} m/s</p>
  `;
}

export function showError(message) {
  const container = document.getElementById('weather-result');
  container.innerHTML = `<p style="color:red;">${message}</p>`;
}
