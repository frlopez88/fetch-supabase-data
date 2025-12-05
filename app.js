let url = "https://bdygoubdkehbckhaomol.supabase.co/rest/v1/cars";
let apikey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJkeWdvdWJka2VoYmNraGFvbW9sIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ4MDY3MzYsImV4cCI6MjA4MDM4MjczNn0.z0e3pKF4YvDuP3vHBJEvd8BWQfkuB4NJsEGjrlfB4JQ";

async function getCars() {

    let response = await fetch(url, {
        method: "GET",
        headers: {
            "apikey": apikey
        }
    });

    let data = await response.json();


    let carList = document.getElementById("carList");

    for (let i = 0; i < data.length; i++) {

        carList.innerHTML += `<li class="list-group-item">${data[i].make}</li>`;

    }


}

async function createCar() {

    event.preventDefault();

    let make = document.getElementById("make").value;
    let color = document.getElementById("color").value;
    let year = document.getElementById("year").value;

    let car = {
        "make": make,
        "color": color,
        "year": year
    }

    

    let response = await fetch(url, {
        method: "POST",
        headers: {
            "apikey": apikey,
            "Content-Type": "application/json"
        },
        body: JSON.stringify(car)
    });

    console.log("Object Created")

}

