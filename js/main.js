import { getWeather } from './api.js';
import { showWeather, showError } from './ui.js';

document.getElementById('weather-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const city = document.getElementById('city-input').value.trim();
    if (!city) return;

    try {
        const data = await getWeather(city);
        showWeather(data);
    } catch (error) {
        showError(error.message);
    }
});