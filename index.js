const loader = document.getElementById("loader");

function PrepareContent(obj) {
    let content = "";
    content += `
        <div class='card'>
            <img class='card-img' src='https:${obj.current.condition.icon}' />
            <div class='card-body'>
                <h5 class='card-title'>${obj.location.name}, ${obj.location.country}</h5>
                <p class='card-text'>${obj.current.temp_c} °C</p>
                <p class='card-text'>${obj.current.condition.text}</p>
            </div>
        </div>
    `;
    return content;
}

async function GetWeather(cityName) {
    let url = `https://api.weatherapi.com/v1/current.json?key=e50dd5c835bb435bbfb205010262610&q=${cityName}`;

    const xhr = new XMLHttpRequest();
    xhr.open("GET", url, true);

    xhr.onload = () => {
        const obj = JSON.parse(xhr.responseText);
        console.log(obj);
        loader.style.display = "none";

        if (obj.error) {
            alert("Seher tapilmadi, duzgun yazin");
            return;
        }

        let content = PrepareContent(obj);
        const section = document.getElementById("result");
        section.innerHTML = content;
        document.cookie = "city=" + cityName;
    }

    xhr.onerror = (err) => {
        loader.style.display = "none";
        alert("Error");
    }

    xhr.send();
}

async function GetWeatherCall() {
    let city = document.getElementById("city").value;
    loader.style.display = "block";
    GetWeather(city)
        .then(() => {
            console.log("Ended");
        });
}

if (document.cookie != "") {
    let savedCity = document.cookie.replace("city=", "");
    loader.style.display = "block";
    GetWeather(savedCity);
}