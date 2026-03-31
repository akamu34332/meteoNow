const apiKey = "7d28af433123918062a70511f2389555"; 

const searchBtn = document.getElementById("searchBtn");
const geoBtn = document.getElementById("geoBtn");

searchBtn.addEventListener("click", ()=>getWeatherByCity(document.getElementById("cityInput").value.trim()));
geoBtn.addEventListener("click", getWeatherByGeo);

function getWeatherByCity(city){
    if(city === "") { alert("Veuillez saisir une ville"); return; }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=fr`;

    fetch(url)
    .then(res => res.json())
    .then(data => {
        if(data.cod && data.cod !== 200){ alert("Ville inexistante"); return; }
        displayWeather(data);
        getForecast(data.coord.lat, data.coord.lon);
    })
    .catch(err => { console.error(err); alert("Erreur récupération météo"); });
}

function getWeatherByGeo(){
    if(navigator.geolocation){
        navigator.geolocation.getCurrentPosition(pos=>{
            const lat = pos.coords.latitude;
            const lon = pos.coords.longitude;
            const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric&lang=fr`;
            fetch(url)
            .then(res => res.json())
            .then(data => { displayWeather(data); getForecast(lat, lon); })
            .catch(err => { console.error(err); alert("Erreur récupération météo"); });
        });
    } else { alert("Géolocalisation non supportée"); }
}

function displayWeather(data){
    document.getElementById("city").textContent = data.name;
    document.getElementById("temperature").textContent = `Température : ${data.main.temp} °C`;
    document.getElementById("description").textContent = `Météo : ${data.weather[0].description}`;
    document.getElementById("humidity").textContent = `Humidité : ${data.main.humidity} %`;
    document.getElementById("wind").textContent = `Vent : ${data.wind.speed} m/s`;
    document.getElementById("icon").src = `http://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    
    const main = data.weather[0].main.toLowerCase();
    const container = document.querySelector(".container");
    if(main.includes("cloud")) container.style.background = "#d7d2cc"; 
    else if(main.includes("rain")) container.style.background = "#4e54c8";
    else if(main.includes("clear")) container.style.background = "#fbc2eb";
    else container.style.background = "#4facfe";
}


function getForecast(lat, lon){
    const url = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric&lang=fr`;
    fetch(url)
    .then(res => res.json())
    .then(data => {
        const forecastCards = document.getElementById("forecastCards");
        forecastCards.innerHTML = "";
        
        for(let i=8; i<=24; i+=8){
            const day = data.list[i];
            const card = document.createElement("div");
            card.classList.add("forecast-card");
            card.innerHTML = `
                <h4>${new Date(day.dt_txt).toLocaleDateString("fr-FR")}</h4>
                <img src="http://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png" width="50">
                <p>${day.main.temp} °C</p>
                <p>${day.weather[0].description}</p>
            `;
            forecastCards.appendChild(card);
        }
    })
    .catch(err => console.error(err));
}