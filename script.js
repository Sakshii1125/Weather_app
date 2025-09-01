const api = {
  key: "fcc8de7015bbb202209bbf0261babf4c", 
  base: "https://api.openweathermap.org/data/2.5/"
};

const searchbox = document.querySelector('.search-box');
searchbox.addEventListener('keypress', setQuery);

function setQuery(evt) {
  if (evt.key === "Enter") {
    getResults(searchbox.value);
  }
}

function getResults(query) {
  fetch(`${api.base}weather?q=${query}&units=metric&APPID=${api.key}`)
    .then(res => res.json())
    .then(displayResults)
    .catch(() => alert("Error fetching data."));
}

function getWeatherByLocation(lat, lon) {
  fetch(`${api.base}weather?lat=${lat}&lon=${lon}&units=metric&APPID=${api.key}`)
    .then(res => res.json())
    .then(displayResults)
    .catch(() => alert("Error fetching location weather."));
}

function displayResults(weather) {
  if (weather.cod !== 200) {
    alert("❌ City not found!");
    return;
  }

  document.querySelector('.location .city').innerText = `${weather.name}, ${weather.sys.country}`;
  document.querySelector('.location .date').innerText = dateBuilder(new Date());

  document.querySelector('.current .temp').innerHTML = `${Math.round(weather.main.temp)}<span>°c</span>`;
  document.querySelector('.current .weather').innerText = weather.weather[0].description;
  document.querySelector('.current .hi-low').innerText = 
      `${Math.round(weather.main.temp_min)}°c / ${Math.round(weather.main.temp_max)}°c`;

  document.getElementById("humidity").innerText = `${weather.main.humidity}%`;
  document.getElementById("wind").innerText = `${Math.round(weather.wind.speed * 3.6)} km/h`;
  document.getElementById("pressure").innerText = `${weather.main.pressure} hPa`;
  document.getElementById("feels").innerText = `${Math.round(weather.main.feels_like)}°c`;

  setBackground(weather.weather[0].main);
}

function dateBuilder(d) {
  let months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  let days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  return `${days[d.getDay()]} ${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

// Change background based on weather type
function setBackground(weatherType) {
  const images = {
    clear: "https://images.pexels.com/photos/186980/pexels-photo-186980.jpeg?cs=srgb&dl=pexels-tahir-shaw-50609-186980.jpg&fm=jpg",
    clouds: "https://images.unsplash.com/photo-1611928482473-7b27d24eab80?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2xvdWR5JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D",
    rain: "https://static.vecteezy.com/system/resources/thumbnails/052/073/103/small/soft-rain-falls-on-leaves-creating-a-soothing-ambiance-in-the-green-wilderness-photo.jpg",
    snow: "https://media.wired.com/photos/65e83b39f0b1b3977f10f101/master/w_1600%2Cc_limit/iStock-613015246.jpg",
    thunderstorm: "https://img.freepik.com/free-photo/weather-effects-collage-concept_23-2150062064.jpg?semt=ais_hybrid&w=740&q=80",
    drizzle: "https://png.pngtree.com/thumb_back/fh260/background/20230113/pngtree-hd-grassland-rainy-weather-image_1516180.jpg",
    mist: "https://images.unsplash.com/photo-1508739773434-c26b3d09e071",
    fog: "https://images.unsplash.com/photo-1508739773434-c26b3d09e071"
  };
  const bgUrl = images[weatherType.toLowerCase()] || "https://images.pexels.com/photos/1107717/pexels-photo-1107717.jpeg?cs=srgb&dl=pexels-fotios-photos-1107717.jpg&fm=jpg";
  document.body.style.backgroundImage = `url(${bgUrl}?auto=format&fit=crop&w=1950&q=80)`;
}

// Detect location on page load
window.onload = function() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => getWeatherByLocation(pos.coords.latitude, pos.coords.longitude),
      () => getResults("Pune") // fallback city
    );
  } else {
    getResults("Pune");
  }
};
