// const cityname=document.getElementById("inputcity").value;
const searchbttn=document.getElementById("searchicon");


async function checkwether(cityname) {

    const apiKey = "f11fa93e4e6cbede21126de0bc8bda30";

    const apiURL = `https://api.openweathermap.org/data/2.5/weather?q=${cityname},IN&appid=${apiKey}&units=metric`;
    const rowdata = await fetch(apiURL);
    const data = await rowdata.json();
    console.log(data);
    
    const condition = data.weather[0].main;
    if(condition === "Clouds"){
        document.getElementById("wetherimg").src = "cloud.png";
    }
    else if(condition==="Clear"){
        document.getElementById("wetherimg").src = "clear.png";
    }
    else if(condition==="Rain"){
        document.getElementById("wetherimg").src = "rain.png";
    }
    else if(condition==="Snow"){
        document.getElementById("wetherimg").src = "snow.png";
    }
    else if(condition === "Mist" || condition === "Haze" || condition === "Smoke"){
        document.getElementById("wetherimg").src = "mist.png";
    }
    else{
        document.getElementById("wetherimg").src = "default.png";
    }

    const cityelement=document.getElementById("city");
    cityelement.innerText=cityname;

    const humidityelement=document.getElementById("humidityper");
    humidityelement.innerText="humidity:"+data.main.humidity+"%";

    const temp1=document.getElementById("temp2");
    temp1.innerText=data.main.temp +"°C";

    const wind1=document.getElementById("windspeed");
    wind1.innerText="Wind speed :"+data.wind.speed+"km/h";
}


function validate(cityname){
    if(cityname.trim()===""){
        alert("Enter city name");
        return false
    }
    const cityPattern = /^[A-Za-z\s]+$/; //grace code
    if(!cityPattern.test(cityname)){
        alert("invalid cityname");
        return false;
    }
    if(cityname.length<2){
        alert("city name is too sort");
        return false;
    }
    return true;
}


searchbttn.addEventListener("click",function(){
    const cityname=document.getElementById("inputcity").value;
    if(validate(cityname)){
        checkwether(cityname);
    }
})



