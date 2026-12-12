let buttons = document.querySelectorAll(".mode-btn");
let selectedMode = "";
let currentBooking = {};
// Sample route details
let routeData = {
    "Bhubaneswar-Cuttack": {
        Train: { fare: 30, time: "30 minutes" },
        Bus: { fare: 50, time: "1 hour" },
        Car: { fare: 350, time: "1 hour" }
    },

    "Bhubaneswar-Puri": {
        Train: { fare: 40, time: "1 hour 15 minutes" },
        Bus: { fare: 100, time: "1 hour 30 minutes" },
        Car: { fare: 900, time: "1 hour 15 minutes" }
    },

    "Bhubaneswar-Kolkata": {
        Train: { fare: 350, time: "7 hours" },
        Bus: { fare: 700, time: "9 hours" },
        Car: { fare: 4500, time: "7 hours 30 minutes" }
    }
};

// Select transport
for (let button of buttons) {
    button.onclick = function() {

        selectedMode = button.innerHTML;

        for (let b of buttons) {
            b.classList.remove("active");
        }

        button.classList.add("active");

        document.getElementById("booking-area").innerHTML = `
            <h3>Search ${selectedMode} Routes</h3>

            <form id="search-form">

                <label>From:</label>
                <select id="from">
                    <option value="Bhubaneswar">Bhubaneswar</option>
                    <option value="Cuttack">Cuttack</option>
                    <option value="Puri">Puri</option>
                    <option value="Kolkata">Kolkata</option>
                </select>

                <label>To:</label>
                <select id="to">
                    <option value="Cuttack">Cuttack</option>
                    <option value="Puri">Puri</option>
                    <option value="Bhubaneswar">Bhubaneswar</option>
                    <option value="Kolkata">Kolkata</option>
                </select>

                <label>Travel Date:</label>
<input type="date" id="date" required>

<label>Departure Time:</label>
<select id="time">
    <option value="Morning">Morning (6 AM - 12 PM)</option>
    <option value="Afternoon">Afternoon (12 PM - 5 PM)</option>
    <option value="Evening">Evening (5 PM - 10 PM)</option>
</select>

                <label>Passengers:</label>
                <select id="passengers">
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                </select>

                <button type="submit">Search Routes</button>
            </form>

            <div id="result"></div>
        `;

        let today = new Date().toISOString().split("T")[0];
        document.getElementById("date").min = today;

        document.getElementById("search-form").onsubmit = function(event) {
            event.preventDefault();
            searchRoute();
        };
    };
}

// Search for a route
function searchRoute() {

    let from = document.getElementById("from").value;
    let to = document.getElementById("to").value;
    let date = document.getElementById("date").value;
    let time = document.getElementById("time").value;
    let passengers = Number(document.getElementById("passengers").value);
    let result = document.getElementById("result");

    if (from == to) {
        result.innerHTML = "Please select two different places.";
        return;
    }

    let routeName = from + "-" + to;
let reverseRoute = to + "-" + from;

let route = routeData[routeName] || routeData[reverseRoute];

if (!route) {
    result.innerHTML = "Sorry, this sample route is not available.";
    return;
}

let fare = route[selectedMode].fare;
let travelTime = route[selectedMode].time;

let total = fare * passengers;

    currentBooking = {
        mode: selectedMode,
        from: from,
        to: to,
        date: date,
        time: time,
        passengers: passengers,
        fare: fare,
        total: total,
        travelTime: travelTime
    };

    result.innerHTML = `
        <h3>Route Found!</h3>
        <p>Transport: ${selectedMode}</p>
        <p>Journey: ${from} to ${to}</p>
        <p>Date: ${date}</p>
        <p>Passengers: ${passengers}</p>
        <p>Estimated travel time: ${travelTime}</p>
        <p>Fare per passenger: ₹${fare}</p>
        <h3>Total Estimated Fare: ₹${total}</h3>

        <button id="continue-btn">Continue</button>
    `;

    document.getElementById("continue-btn").onclick = showPassengerForm;
}

// Passenger details
function showPassengerForm() {

    let result = document.getElementById("result");

    let formContent = `
        <h3>Passenger Details</h3>

        <form id="passenger-form">
    `;

    for (let i = 1; i <= currentBooking.passengers; i++) {

        formContent += `
            <h4>Passenger ${i}</h4>

            <label>Full Name:</label>
            <input type="text" class="passenger-name" required>

            <label>Age:</label>
            <input type="number" class="passenger-age"
            min="1" max="100" required>
        `;
    }

    formContent += `
            <button type="submit">Review Booking</button>
        </form>
    `;

    result.innerHTML = formContent;

    document.getElementById("passenger-form").onsubmit = function(event) {

        event.preventDefault();

        let names = document.querySelectorAll(".passenger-name");
        let ages = document.querySelectorAll(".passenger-age");

        let passengerList = [];

        for (let i = 0; i < names.length; i++) {

            if (names[i].value.trim() == "" ||
                ages[i].value == "" ||
                Number(ages[i].value) < 1 ||
                Number(ages[i].value) > 100) {

                return;
            }

            passengerList.push({
                name: names[i].value.trim(),
                age: ages[i].value
            });
        }

        showBookingSummary(passengerList);
    };
}

// Booking summary

function showBookingSummary(passengerList) {

    let result = document.getElementById("result");

    let passengerDetails = "";

    for (let passenger of passengerList) {
        passengerDetails += `
            <p>Name: ${passenger.name}</p>
            <p>Age: ${passenger.age}</p>
        `;
    }

    result.innerHTML = `
        <h3>Booking Summary</h3>

        ${passengerDetails}

        <p>Transport: ${currentBooking.mode}</p>
        <p>Journey: ${currentBooking.from} to ${currentBooking.to}</p>
        <p>Travel Date: ${currentBooking.date}</p>
        <p>Departure Time: ${currentBooking.time}</p>
        <p>Passengers: ${currentBooking.passengers}</p>
        <p>Estimated Fare: ₹${currentBooking.total}</p>

        <p>Please check your details carefully.</p>

        <button id="confirm-btn">Confirm Booking</button>
    `;

    document.getElementById("confirm-btn").onclick = function() {
        showConfirmation(passengerList);
    };
}

// Final confirmation
function showConfirmation(passengerList) {

    let bookingId = "AD" + Date.now().toString().slice(-6);

    let names = "";

    for (let passenger of passengerList) {
        names += `<p>${passenger.name} (Age: ${passenger.age})</p>`;
    }

    document.getElementById("result").innerHTML = `
        <h3>Booking Confirmed!</h3>

        <p>Your booking has been confirmed.</p>

        <h3>Booking ID: ${bookingId}</h3>

        <p>Passengers:</p>
        ${names}

        <p>Transport: ${currentBooking.mode}</p>
        <p>Journey: ${currentBooking.from} to ${currentBooking.to}</p>
        <p>Travel Date: ${currentBooking.date}</p>
        <p>Departure Time: ${currentBooking.time}</p>
        <p>Total Estimated Fare: ₹${currentBooking.total}</p>

        <p>Thank you for choosing AD Transit!</p>
        <button onclick="window.print()">Print Booking</button>
    `;
}
// Contact Form

document.getElementById("contact-form").onsubmit = function(event) {

    event.preventDefault();

    let name = document.getElementById("contact-name").value;

    document.getElementById("contact-result").innerHTML =
        "Thank you, " + name + "! Your message has been received.";

    document.getElementById("contact-form").reset();
};