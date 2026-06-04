const apiKey = "3ae7fb205170aed59f48b38c4b7bddb3";

function searchWeather(){
    let city= document.getElementById("searchCity").value;
     
    if (city === ""){
        alert("Enter a City name");
        return;
    }
    
    document.getElementById("results").innerHTML= "Loading weather data...";
    getWeather(city);
}

function getWeather(city){
    const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(url)
        .then(res => {
            if(!res.ok){
                throw new Error("City not found");
            }
            return res.json();
        })
        .then(data => {
            console.log(data);
            displayWeather(data);
        })
        .catch(error => {
            document.getElementById("results").innerHTML="City not found. Try another South African city.";
            console.error(error);
        });
}

function displayWeather(data){
    const name = data.name;
    const temp = Math.round(data.main.temp);
    const condition = data.weather[0].main; // Use 'main' for better display
    const humidity = data.main.humidity;
    const windSpeed = Math.round(data.wind.speed * 3.6); // Convert m/s to km/h
    const feelsLike = Math.round(data.main.feels_like);

    // Update CURRENT WEATHER (exactly like your default format)
    document.getElementById("cityName").textContent = name;
    document.getElementById("temperature").textContent = temp+" °C";
    document.getElementById("condition").textContent = formatCondition(condition);

    // Update DETAILS (exactly like your default format)
    document.getElementById("humidity").textContent =humidity+" %";
    document.getElementById("wind").textContent =windSpeed+" km/h";
    document.getElementById("feelsLike").textContent =`${feelsLike}C`;

    // Update RESULTS message
    document.getElementById("results").innerHTML ="✅ Live weather data for "+name;

    // Clear search input
    document.getElementById("searchCity").value = "";
}

// Format weather condition to match your default style
function formatCondition(condition){
    const conditions = {
        "Clear": "Sunny",
        "Clouds": "Cloudy", 
        "Rain": "Rainy",
        "Drizzle": "Light Rain",
        "Thunderstorm": "Stormy",
        "Snow": "Snowy",
        "Mist": "Foggy",
        "Fog": "Foggy",
        "Haze": "Hazy"
    };
    return conditions[condition] || condition;
}

// Allow Enter key to search
document.getElementById('searchCity').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        searchWeather();
    }
});

// Load Johannesburg as default on page load
document.addEventListener('DOMContentLoaded', function() {
    getWeather("Johannesburg");
});