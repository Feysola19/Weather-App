const apiKey = "7bd07e4286a4ce99928156f467d2e796"
const cityInput = document.getElementById("city-input")
const searchBtn = document.getElementById("search-btn")
const weatherResult = document.getElementById("weather-result")

searchBtn.addEventListener('click', function(){
    const city =  cityInput.value
    if(!city){
        weatherResult.textContent = "Please enter a city name"
        return
    }
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    fetch(url)
        .then(response => response.json())
        .then(data =>{weatherResult.innerHTML =`
        <h2>${data.name}</h2>
        <p>🌡️ Temperature: ${data.main.temp}°C</p>
        <p>🌤️ ${data.weather[0].description}</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
        `
        weatherResult.style.display = "block"})
        .catch(error => console.log(error))

        
})