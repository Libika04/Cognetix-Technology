// script.js
const apiKey = 'YOUR_OPENWEATHER_API_KEY';
let isCelsius = true;
let currentTempC = null;

function getWeather() {
  const city = document.getElementById('cityInput').value;
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(response => {
      if (!response.ok) throw new Error('City not found');
      return response.json();
    })
    .then(data => {
      document.getElementById('errorMessage').textContent = '';
      document.getElementById('weatherInfo').classList.remove('hidden');

      const { name, main, weather, wind } = data;
      currentTempC = main.temp;

      document.getElementById('cityName').textContent = name;
      document.getElementById('description').textContent = weather[0].description;
      document.getElementById('temperature').textContent = `Temperature: ${main.temp} °C`;
      document.getElementById('humidity').textContent = `Humidity: ${main.humidity}%`;
      document.getElementById('wind').textContent = `Wind Speed: ${wind.speed} m/s`;
      document.getElementById('weatherIcon').src = `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;
    })
    .catch(error => {
      document.getElementById('weatherInfo').classList.add('hidden');
      document.getElementById('errorMessage').textContent = error.message;
    });
}

function toggleUnit() {
  if (currentTempC === null) return;

  isCelsius = !isCelsius;
  const temp = isCelsius ? currentTempC : (currentTempC * 9/5) + 32;
  const unit = isCelsius ? '°C' : '°F';
  document.getElementById('temperature').textContent = `Temperature: ${temp.toFixed(1)} ${unit}`;
}
