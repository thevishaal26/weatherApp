// script.js
async function fetchWeather() {
  const city = document.getElementById('city').value;
  const apiKey = '86e74d0c05de41c2aff174213252301';
  const url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=yes`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('City not found');
    }
    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    document.getElementById('weather-details').innerHTML = `<p style="color: red;">${error.message}</p>`;
    document.getElementById('weather-tips').innerHTML = '';
    document.getElementById('fun-fact').innerHTML = '';
  }
}

function displayWeather(data) {
  const weatherDetails = `
    <h2>${data.location.name}, ${data.location.country}</h2>
    <img src="${data.current.condition.icon}" alt="${data.current.condition.text}" />
    <div class="weather-info">
      <div>
        <p><strong>Temperature:</strong></p>
        <p>${data.current.temp_c}&deg;C</p>
      </div>
      <div>
        <p><strong>Condition:</strong></p>
        <p>${data.current.condition.text}</p>
      </div>
      <div>
        <p><strong>Humidity:</strong></p>
        <p>${data.current.humidity}%</p>
      </div>
      <div>
        <p><strong>Wind Speed:</strong></p>
        <p>${data.current.wind_kph} kph</p>
      </div>
    </div>
  `;
  document.getElementById('weather-details').innerHTML = weatherDetails;
  displayWeatherTips(data.current.condition.text);
  updateBackground(data.current.condition.text);
  displayFunFact();  // Display random fun fact when weather data is displayed
}

function displayWeatherTips(condition) {
  let tips = '';
  if (condition.toLowerCase().includes('rain')) {
    tips = '<p>Tip: Carry an umbrella.</p>';
  } else if (condition.toLowerCase().includes('sunny')) {
    tips = '<p>Tip: Wear sunscreen and stay hydrated.</p>';
  } else if (condition.toLowerCase().includes('snow')) {
    tips = '<p>Tip: Wear warm clothes and be cautious on slippery roads.</p>';
  } else {
    tips = '<p>Tip: Stay safe and enjoy your day!</p>';
  }
  document.getElementById('weather-tips').innerHTML = tips;
}

function updateBackground(condition) {
  const body = document.body;
  const hour = new Date().getHours();

  // Check for Day/Night time
  if (hour >= 6 && hour < 18) {
    body.style.backgroundImage = 'linear-gradient(135deg, #f0f0f0, #e0e0e0)'; // Daytime
  } else {
    body.style.backgroundImage = 'linear-gradient(135deg, #2c3e50, #34495e)'; // Nighttime
  }

  // Check for specific weather conditions
  if (condition.toLowerCase().includes('rain')) {
    body.style.backgroundImage = 'url("https://your-rain-image-url.com")'; // Rainy weather
  } else if (condition.toLowerCase().includes('sunny')) {
    body.style.backgroundImage = 'url("https://your-sunny-image-url.com")'; // Sunny weather
  } else if (condition.toLowerCase().includes('snow')) {
    body.style.backgroundImage = 'url("https://your-snow-image-url.com")'; // Snowy weather
  }
}

function displayFunFact() {
  const facts = [
    "Did you know? Rainbows can only be seen when the sun is behind you.",
    "Fun fact: Snowflakes are unique and no two snowflakes are exactly alike!",
    "Did you know? The warmest recorded temperature on Earth was 134°F (56.7°C) in Death Valley, USA.",
    "Fun fact: A single bolt of lightning contains enough energy to cook 100,000 slices of toast!",
    "Did you know? Hailstones can grow as large as a grapefruit!"
  ];

  const randomFact = facts[Math.floor(Math.random() * facts.length)];
  document.getElementById('fun-fact').innerHTML = `<p><strong>Fun Fact:</strong> ${randomFact}</p>`;
}

function toggleDarkMode() {
  const body = document.body;
  body.classList.toggle('dark-mode');
  document.querySelector('.weather-app').classList.toggle('dark-mode');
}

function displayLocalTime() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const day = now.toLocaleDateString();
  const time = `${hours}:${minutes < 10 ? '0' + minutes : minutes}`;
  document.getElementById('local-time').innerText = `Local Time: ${time} - ${day}`;
}
/* adding new feautures  code 121*/
function displayAQI() {
  const aqiValue = document.getElementById('aqi-value').value;
  const aqiDetails = document.getElementById('aqi-details');

  let category = '';
  let message = '';
  let className = '';

  if (aqiValue >= 0 && aqiValue <= 50) {
    category = 'Good';
    message = 'Air quality is satisfactory, and air pollution poses little or no risk.';
    className = 'aqi-good';
  } else if (aqiValue >= 51 && aqiValue <= 100) {
    category = 'Moderate';
    message = 'Air quality is acceptable; some pollutants may affect sensitive groups.';
    className = 'aqi-moderate';
  } else if (aqiValue >= 101 && aqiValue <= 150) {
    category = 'Unhealthy for Sensitive Groups';
    message = 'Sensitive groups may experience health effects; the general public is not likely to be affected.';
    className = 'aqi-unhealthy';
  } else if (aqiValue >= 151 && aqiValue <= 200) {
    category = 'Unhealthy';
    message = 'Everyone may begin to experience health effects; sensitive groups may experience more serious effects.';
    className = 'aqi-unhealthy';
  } else if (aqiValue >= 201 && aqiValue <= 300) {
    category = 'Very Unhealthy';
    message = 'Health alert: everyone may experience more serious health effects.';
    className = 'aqi-hazardous';
  } else if (aqiValue > 300) {
    category = 'Hazardous';
    message = 'Health warning of emergency conditions: everyone is more likely to be affected.';
    className = 'aqi-hazardous';
  } else {
    category = 'Invalid';
    message = 'Please enter a valid AQI value.';
    className = '';
  }

  aqiDetails.innerHTML = `
    <div class="aqi-box ${className}">
      <h4>AQI Category: ${category}</h4>
      <p>${message}</p>
    </div>
  `;
}



/* adding new feautures  code 121*/
function displayWeeklySummary() {
  const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
  let summary = '<h4>Weekly Weather Summary:</h4><ul>';

  days.forEach(day => {
    const weather = document.getElementById(day).value;
    if (weather) {
      summary += `<li><strong>${capitalize(day)}:</strong> ${weather}</li>`;
    }
  });

  summary += '</ul>';
  document.getElementById('weekly-summary').innerHTML = summary;
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/* adding new feautures  ends here code 121*/
function suggestActivities(data) {
  const activitySuggestions = document.getElementById('activity-suggestions');
  let suggestion = '';

  const temperature = data.current.temp_c;
  const condition = data.current.condition.text.toLowerCase();

  if (condition.includes('rain') || condition.includes('snow') || condition.includes('storm')) {
    suggestion = 'It might not be the best day for outdoor activities due to the weather conditions.';
  } else if (temperature < 0) {
    suggestion = 'It\'s very cold outside. If you plan to go out, make sure to wear warm clothes and stay safe.';
  } else if (temperature > 35) {
    suggestion = 'It\'s very hot outside. Consider staying indoors or going out in the early morning or late evening to avoid the heat.';
  } else {
    suggestion = 'The weather looks great for outdoor activities! Enjoy your day.';
  }

  activitySuggestions.innerHTML = `<p>${suggestion}</p>`;
}

// Call the function in displayWeather to provide suggestions based on fetched weather data
function displayWeather(data) {
  const weatherDetails = `
    <h2>${data.location.name}, ${data.location.country}</h2>
    <img src="${data.current.condition.icon}" alt="${data.current.condition.text}" />
    <div class="weather-info">
      <div>
        <p><strong>Temperature:</strong></p>
        <p>${data.current.temp_c}&deg;C</p>
      </div>
      <div>
        <p><strong>Condition:</strong></p>
        <p>${data.current.condition.text}</p>
      </div>
      <div>
        <p><strong>Humidity:</strong></p>
        <p>${data.current.humidity}%</p>
      </div>
      <div>
        <p><strong>Wind Speed:</strong></p>
        <p>${data.current.wind_kph} kph</p>
      </div>
    </div>
  `;
  document.getElementById('weather-details').innerHTML = weatherDetails;
  displayWeatherTips(data.current.condition.text);
  updateBackground(data.current.condition.text);
  displayFunFact();  // Display random fun fact when weather data is displayed
  suggestActivities(data);  // Provide activity suggestions
}


// Call this function to display local time
displayLocalTime();
