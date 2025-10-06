const API_KEY = "d41c64f4d13f63b7ec1bfd28bbc750d3"; // Reemplaza con tu clave de OpenWeatherMap

export async function getWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=es`;
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error('Ciudad no encontrada');
        const data = await response.json();
        return data;
    } catch (error) {
        throw error;
    }
}