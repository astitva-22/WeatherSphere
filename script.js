// =======================================
// WeatherSphere
// script.js
// Part 1
// =======================================

// -----------------------------
// API
// -----------------------------

const BASE_URL =
"https://geocoding-api.open-meteo.com/v1/search";

const WEATHER_URL =
"https://api.open-meteo.com/v1/forecast";

// -----------------------------
// DOM Elements
// -----------------------------

const cityInput =
document.getElementById("cityInput");

const searchBtn =
document.getElementById("searchBtn");

const locationBtn =
document.getElementById("locationBtn");

const cityName =
document.getElementById("cityName");

const country =
document.getElementById("country");

const temp =
document.getElementById("temp");

const description =
document.getElementById("description");

const weatherIcon =
document.getElementById("weatherIcon");

const humidity =
document.getElementById("humidity");

const humidity2 =
document.getElementById("humidity2");

const wind =
document.getElementById("wind");

const wind2 =
document.getElementById("wind2");

const pressure =
document.getElementById("pressure");

const visibility =
document.getElementById("visibility");

const feels =
document.getElementById("feels");

const feelsLike =
document.getElementById("feelsLike");

const clouds =
document.getElementById("clouds");

const sunrise =
document.getElementById("sunrise");

const sunset =
document.getElementById("sunset");

const loader =
document.getElementById("loader");

function showLoader(){
loader.style.display="flex";
}
function hideLoader(){
loader.style.display="none";
}
searchBtn.addEventListener("click",()=>{

const city=cityInput.value.trim();

if(city===""){

alert("Enter a city");

return;

}

searchCity(city);

});

cityInput.addEventListener("keydown",(e)=>{

if(e.key==="Enter"){

searchBtn.click();

}

});

// -----------------------------
// Search City
// -----------------------------

async function searchCity(city){

showLoader();

try{

const response=
await fetch(
`${BASE_URL}?name=${city}&count=1`
);

const data=
await response.json();

if(!data.results){

alert("City not found");

hideLoader();

return;

}

const place=data.results[0];

cityName.innerHTML=
place.name;

country.innerHTML=
place.country;

getWeather(

place.latitude,

place.longitude

);

}catch(err){

console.log(err);

alert("Something went wrong");

}

hideLoader();

}

// -----------------------------
// Current Location
// -----------------------------

locationBtn.addEventListener("click",()=>{

navigator.geolocation.getCurrentPosition(

(position)=>{

console.log(position);

const lat=position.coords.latitude;
const lon=position.coords.longitude;

console.log(lat,lon);

showToast("Location Found");

getWeather(lat,lon);

},

(error)=>{

console.log(error);

alert(error.message);

}

);

});
function weatherText(code){

const weather={

0:"Clear Sky",

1:"Mainly Clear",

2:"Partly Cloudy",

3:"Cloudy",

45:"Fog",

48:"Fog",

51:"Light Drizzle",

53:"Drizzle",

55:"Heavy Drizzle",

61:"Light Rain",

63:"Rain",

65:"Heavy Rain",

71:"Snow",

73:"Snow",

75:"Heavy Snow",

80:"Rain Showers",

81:"Rain Showers",

82:"Heavy Rain",

95:"Thunderstorm"

};

return weather[code] ||

"Unknown";

}
// =======================================
// WeatherSphere
// Part 2
// Update Current Weather
// =======================================

// -----------------------------
// Weather Icons
// -----------------------------

function weatherIconURL(code){

  if(code===0)
      return "https://cdn-icons-png.flaticon.com/512/869/869869.png";

  if([1,2,3].includes(code))
      return "https://cdn-icons-png.flaticon.com/512/1163/1163661.png";

  if([45,48].includes(code))
      return "https://cdn-icons-png.flaticon.com/512/1779/1779807.png";

  if([51,53,55,61,63,65,80,81,82].includes(code))
      return "https://cdn-icons-png.flaticon.com/512/1146/1146869.png";

  if([71,73,75].includes(code))
      return "https://cdn-icons-png.flaticon.com/512/642/642102.png";

  if(code===95)
      return "https://cdn-icons-png.flaticon.com/512/1779/1779940.png";

  return "https://cdn-icons-png.flaticon.com/512/869/869869.png";

}

// -----------------------------
// Time Formatter
// -----------------------------

function formatTime(time){

  const date=new Date(time);

  return date.toLocaleTimeString([],{

      hour:"2-digit",

      minute:"2-digit"

  });

}

// -----------------------------
// Background
// -----------------------------

function updateBackground(code){

  if(code===0){

      document.body.style.background=
      "linear-gradient(135deg,#4facfe,#00f2fe)";

      return;
  }

  if([1,2,3].includes(code)){

      document.body.style.background=
      "linear-gradient(135deg,#667db6,#0082c8,#0082c8,#667db6)";

      return;
  }

  if([45,48].includes(code)){

      document.body.style.background=
      "linear-gradient(135deg,#757f9a,#d7dde8)";

      return;
  }

  if([51,53,55,61,63,65,80,81,82].includes(code)){

      document.body.style.background=
      "linear-gradient(135deg,#314755,#26a0da)";

      return;
  }

  if([71,73,75].includes(code)){

      document.body.style.background=
      "linear-gradient(135deg,#E6DADA,#274046)";

      return;
  }

  if(code===95){

      document.body.style.background=
      "linear-gradient(135deg,#232526,#414345)";

  }

}

// -----------------------------
// Update UI
// -----------------------------

function updateCurrentWeather(data){

  const current=data.current;

  const daily=data.daily;

  temp.innerHTML=
  Math.round(current.temperature_2m)+"°";

  description.innerHTML=
  weatherText(current.weather_code);

  weatherIcon.src=
  weatherIconURL(current.weather_code);

  humidity.innerHTML=
  current.relative_humidity_2m+"%";

  humidity2.innerHTML=
  current.relative_humidity_2m+"%";

  wind.innerHTML=
  current.wind_speed_10m+" km/h";

  wind2.innerHTML=
  current.wind_speed_10m+" km/h";

  pressure.innerHTML=
  current.pressure_msl+" hPa";

  visibility.innerHTML=
  (current.visibility/1000).toFixed(1)+" km";

  feels.innerHTML=
  Math.round(current.apparent_temperature)+"°C";

  feelsLike.innerHTML=
  "Feels Like "+
  Math.round(current.apparent_temperature)+"°C";

  clouds.innerHTML=
  current.cloud_cover+"%";

  sunrise.innerHTML=
  formatTime(daily.sunrise[0]);

  sunset.innerHTML=
  formatTime(daily.sunset[0]);

  updateBackground(current.weather_code);
  updateAQI(current.temperature_2m);

}
function updateAQI(temp){

    const aqi=document.getElementById("aqi");
    const bar=document.getElementById("aqiProgress");
    
    if(temp<=10){
    
    aqi.innerHTML="Excellent";
    bar.style.width="20%";
    bar.style.background="#22c55e";
    
    }
    
    else if(temp<=20){
    
    aqi.innerHTML="Good";
    bar.style.width="40%";
    bar.style.background="#4ade80";
    
    }
    
    else if(temp<=30){
    
    aqi.innerHTML="Moderate";
    bar.style.width="60%";
    bar.style.background="#facc15";
    
    }
    
    else if(temp<=40){
    
    aqi.innerHTML="Poor";
    bar.style.width="80%";
    bar.style.background="#fb923c";
    
    }
    
    else{
    
    aqi.innerHTML="Very Poor";
    bar.style.width="100%";
    bar.style.background="#ef4444";
    
    }
    
    }
// -----------------------------
// Default City
// -----------------------------

window.onload=()=>{

  searchCity("Delhi");

};

const hourlyForecast=document.getElementById("hourlyForecast");
const forecast=document.getElementById("forecast");

async function getWeather(latitude,longitude){

showLoader();

try{

const response=await fetch(

`${WEATHER_URL}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,pressure_msl,cloud_cover,visibility,wind_speed_10m,weather_code&hourly=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset&forecast_days=7&timezone=auto`

);

const data=await response.json();

updateCurrentWeather(data);

displayHourlyForecast(data);

displayWeeklyForecast(data);

}catch(err){

console.log(err);

alert("Unable to fetch weather.");

}

hideLoader();

}

function displayHourlyForecast(data){

hourlyForecast.innerHTML="";

const hours=data.hourly.time;
const temps=data.hourly.temperature_2m;
const codes=data.hourly.weather_code;

const currentHour=new Date(data.current.time).getHours();

for(let i=currentHour;i<currentHour+12 && i<hours.length;i++){

const card=document.createElement("div");

card.className="hourlyCard fade";

const hour=new Date(hours[i]);

card.innerHTML=`

<h4>${hour.toLocaleTimeString([],{
hour:"2-digit"
})}</h4>

<img src="${weatherIconURL(codes[i])}">

<h3>${Math.round(temps[i])}°</h3>

<p>${weatherText(codes[i])}</p>

`;

hourlyForecast.appendChild(card);

}

}

function displayWeeklyForecast(data){

forecast.innerHTML="";

const days=data.daily.time;
const max=data.daily.temperature_2m_max;
const min=data.daily.temperature_2m_min;
const codes=data.daily.weather_code;

for(let i=0;i<days.length;i++){

const card=document.createElement("div");

card.className="forecastCard fade";

const day=new Date(days[i]);

card.innerHTML=`

<h3>${day.toLocaleDateString("en-US",{
weekday:"long"
})}</h3>

<img src="${weatherIconURL(codes[i])}">

<h2>${Math.round(max[i])}°</h2>

<p>Min ${Math.round(min[i])}°</p>

`;

forecast.appendChild(card);

}

}
const themeBtn=document.getElementById("themeBtn");

themeBtn.addEventListener("click",()=>{

document.body.classList.toggle("dark");

localStorage.setItem(

"theme",

document.body.classList.contains("dark")

);

});

window.addEventListener("load",()=>{

const dark=

localStorage.getItem("theme");

if(dark==="true"){

document.body.classList.add("dark");

}

});

let favorites=

JSON.parse(

localStorage.getItem("favorites")

)||[];

function addFavorite(city){

if(city==="")return;

if(favorites.includes(city))return;

favorites.push(city);

localStorage.setItem(

"favorites",

JSON.stringify(favorites)

);

}

function removeFavorite(city){

favorites=

favorites.filter(item=>item!==city);

localStorage.setItem(

"favorites",

JSON.stringify(favorites)

);

}

function getFavorites(){

return favorites;

}
const weatherBg=document.querySelector(".background");

function setWeatherTheme(code){

if(code===0){

weatherBg.style.background=
"linear-gradient(135deg,#4facfe,#00f2fe)";

return;

}

if([1,2,3].includes(code)){

weatherBg.style.background=
"linear-gradient(135deg,#667db6,#0082c8,#667db6)";

return;

}

if([45,48].includes(code)){

weatherBg.style.background=
"linear-gradient(135deg,#757F9A,#D7DDE8)";

return;

}

if([51,53,55,61,63,65,80,81,82].includes(code)){

weatherBg.style.background=
"linear-gradient(135deg,#314755,#26a0da)";

return;

}

if([71,73,75].includes(code)){

weatherBg.style.background=
"linear-gradient(135deg,#E6DADA,#274046)";

return;

}

if(code===95){

weatherBg.style.background=
"linear-gradient(135deg,#232526,#414345)";

}

}

function animateCards(){

document
.querySelectorAll(
".card,.forecastCard,.hourlyCard,.sunCard"
)
.forEach((card,index)=>{

card.style.opacity="0";
card.style.transform="translateY(25px)";

setTimeout(()=>{

card.style.transition=".5s";
card.style.opacity="1";
card.style.transform="translateY(0)";

},index*80);

});

}

function saveRecent(city){

let recent=

JSON.parse(

localStorage.getItem("recentCities")

)||[];

recent=recent.filter(c=>c!==city);

recent.unshift(city);

if(recent.length>5){

recent.pop();

}

localStorage.setItem(

"recentCities",

JSON.stringify(recent)

);

}

function getRecentCities(){

return JSON.parse(

localStorage.getItem("recentCities")

)||[];

}

function clearRecentCities(){

localStorage.removeItem("recentCities");

}

function isDay(){

const hour=new Date().getHours();

return hour>=6 && hour<18;

}

function applyDayNight(){

if(isDay()){

document.body.classList.remove("night");

}else{

document.body.classList.add("night");

}

}

const oldUpdateCurrentWeather=updateCurrentWeather;

updateCurrentWeather=function(data){

oldUpdateCurrentWeather(data);

setWeatherTheme(data.current.weather_code);

animateCards();

applyDayNight();

};

searchBtn.addEventListener("click",()=>{

const city=cityInput.value.trim();

if(city){

saveRecent(city);

}

});

const bg=document.querySelector(".background");

function weatherEffects(code){

const old=document.querySelector(".rain");

if(old)old.remove();

const oldSnow=document.querySelector(".snow");

if(oldSnow)oldSnow.remove();

if(code>=61&&code<=82){

const rain=document.createElement("div");

rain.className="rain";

document.body.appendChild(rain);

for(let i=0;i<180;i++){

const d=document.createElement("div");

d.className="drop";

d.style.left=Math.random()*100+"%";

d.style.animationDuration=.4+Math.random()+"s";

d.style.animationDelay=Math.random()+"s";

rain.appendChild(d);

}

}

if(code>=71&&code<=75){

const snow=document.createElement("div");

snow.className="snow";

document.body.appendChild(snow);

for(let i=0;i<80;i++){

const s=document.createElement("div");

s.className="snowflake";

s.innerHTML="❄";

s.style.left=Math.random()*100+"%";

s.style.animationDuration=5+Math.random()*5+"s";

snow.appendChild(s);

}

}

if(code==95){

let flash=0;

setInterval(()=>{

flash++;

document.body.style.filter=

flash%2==0?

"brightness(1.3)":

"brightness(1)";

},300);

}

}

const oldUpdate=updateCurrentWeather;

updateCurrentWeather=function(data){

oldUpdate(data);

weatherEffects(data.current.weather_code);

}

function showToast(msg){

const toast=document.createElement("div");

toast.innerHTML=msg;

toast.style.position="fixed";

toast.style.bottom="20px";

toast.style.right="20px";

toast.style.padding="15px 25px";

toast.style.background="rgba(0,0,0,.7)";

toast.style.color="white";

toast.style.borderRadius="12px";

toast.style.zIndex="9999";

toast.style.backdropFilter="blur(10px)";

document.body.appendChild(toast);

setTimeout(()=>{

toast.remove();

},2500);

}

searchBtn.addEventListener("click",()=>{

showToast("Weather Updated");

});

locationBtn.addEventListener("click",()=>{

showToast("Current Location Loaded");
});
window.addEventListener("online",()=>{
showToast("Internet Connected");
});
window.addEventListener("offline",()=>{
showToast("Internet Disconnected");
});