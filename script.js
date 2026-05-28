const apiKey = '7c338bf92b7df891d4db302c36faf59d';
const city = 'Душанбе';

async function fetchWeather() {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=ru`;
    
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(response.status);
        
        const data = await response.json();

        document.getElementById('city-display').innerText = data.name;
        document.getElementById('temp').innerText = `${Math.round(data.main.temp)}°C`;
        document.getElementById('status').innerText = data.weather[0].description;
        document.getElementById('humidity').innerText = `${data.main.humidity}%`;
        
        document.getElementById('current-date').innerText = new Date().toLocaleDateString('ru-RU', { 
            weekday: 'long', day: 'numeric', month: 'long' 
        });

    } catch (error) {
        document.getElementById('status').innerText = "Ошибка данных";
    }
}

async function getForecast() {
    const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric&lang=ru`;
    
    try {
        const response = await fetch(forecastUrl);
        if (!response.ok) throw new Error(response.status);
        
        const data = await response.json();
        const container = document.getElementById('forecast');
        
        if (!container) return;
        container.innerHTML = ''; 

        const dailyData = data.list.filter(reading => reading.dt_txt.includes("12:00:00"));
        
        dailyData.forEach(day => {
            const date = new Date(day.dt * 1000);
            const dayName = date.toLocaleDateString('ru-RU', { weekday: 'short' });

            const card = `
                <div class="forecast_item">
                    <span class="forecast_day">${dayName}</span>
                    <span class="forecast_temp">${Math.round(day.main.temp)}°C</span>
                    <span class="forecast_desc">${day.weather[0].description}</span>
                </div>
            `;
            container.innerHTML += card;
        });

    } catch (error) {
        console.error(error);
    }
}

fetchWeather();
getForecast();

function updateTimeBlock() {
    const now = new Date();

    const time = now.toLocaleTimeString('ru-RU', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });

    const date = now.toLocaleDateString('ru-RU', {
        weekday: 'long',
        day: 'numeric',
        month: 'long'
    });

    document.getElementById('live-time').innerText = time;
    document.getElementById('time-date').innerText = date;
}
updateTimeBlock();

setInterval(updateTimeBlock, 1000);