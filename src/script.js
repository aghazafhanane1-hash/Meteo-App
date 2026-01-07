const boton = document.getElementById("btn");
const resultado = document.getElementById("resultado");

boton.addEventListener("click", obtenerClima);

async function obtenerClima() {
    const ciudad = document.getElementById("ciudad").value.trim();

    if (ciudad === "") {
        resultado.innerHTML = "❌ Por favor, introduce una ciudad.";
        return;
    }

    try {
        // 1️⃣ Obtener coordenadas (solo Francia)
        const geoURL = `https://geocoding-api.open-meteo.com/v1/search?name=${ciudad}&country=FR&count=1&language=es`;
        const geoResponse = await fetch(geoURL);
        const geoData = await geoResponse.json();

        if (!geoData.results) {
            resultado.innerHTML = "❌ Ciudad no encontrada en Francia.";
            return;
        }

        const { latitude, longitude, name } = geoData.results[0];

        // 2️⃣ Obtener clima actual
        const climaURL = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
        const climaResponse = await fetch(climaURL);
        const climaData = await climaResponse.json();

        const clima = climaData.current_weather;

        resultado.innerHTML = `
            <h2>📍 ${name}</h2>
            <p>🌡️ Temperatura: <b>${clima.temperature} °C</b></p>
            <p>💨 Viento: <b>${clima.windspeed} km/h</b></p>
            <p>☁️ Código del clima: <b>${clima.weathercode}</b></p>
        `;
    } catch (error) {
        resultado.innerHTML = "⚠️ Error al obtener los datos.";
        console.error(error);
    }
}
