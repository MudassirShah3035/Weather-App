let searchIcon = document.querySelector(".fa-magnifying-glass");
let input = document.querySelector("input");
let res1 = document.querySelector(".res1 h2");
let temp = document.querySelector(".first-child h3");
let humidity = document.querySelector(".humid p");
let wind = document.querySelector(".wind p");
let img = document.querySelector(".first-child img");

let apikey = "d325f50fd59a93dbe5769c51a5616c3d";


searchIcon.addEventListener("click", async () => {
        let city = input.value;

        let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric`;

        try {
        let response = await fetch(url);
        let data = await response.json();

        if (data.cod !== 200) {
            res1.textContent = "City not found";
            temp.textContent = "--";
            humidity.textContent = "--";
            wind.textContent = "--";
            return;
        }


        res1.textContent = data.name;

        if (data.main.temp < 18) {
            img.src = "images/rain.png";
        } else if (data.main.temp >= 30) {
            img.src = "images/sunny.png";
        } else {
            img.src = "images/clude.png";
        }
        temp.textContent = data.main.temp + "°C";
        humidity.textContent = data.main.humidity + "%";
        wind.textContent = data.wind.speed + "m/s";


    } catch (error) {
        console.log(error);
        res1.textContent = "Network error";
    }
    });

let datebox = document.querySelector(".time p");

function updateDate(){
    let now = new Date();
    let days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
    let months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    let dayName = days[now.getDay()];
    let month = months[now.getMonth()];
    let date = now.getDate();
    let fullYear = now.getFullYear();

    let currentDate = `${dayName} ${date} ${month} ${fullYear}`;

    console.log(currentDate);
    datebox.textContent = currentDate;
}
updateDate();

    let timebox = document.querySelector(".time h2");
    function updateTime(){
        let now = new Date();

        let hours = now.getHours();
        let minutes = now.getMinutes();

        let ampm = hours >= 12 ? "PM" : "AM";

        hours = hours % 12;
        hours = hours ? hours : 12;

        minutes = minutes < 10 ? "0"+minutes : minutes;

        let currentTime = `${hours}:${minutes} ${ampm}`;

        timebox.textContent = currentTime;

    }

    updateTime();

