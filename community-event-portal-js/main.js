console.log("Welcome to the Community Portal");

window.onload = () => {
    console.log("Page Fully Loaded");
};

const eventContainer = document.querySelector("#eventContainer");

let events = [
    {
        name: "Music Night",
        category: "Music",
        date: "2026-06-15",
        seats: 5
    },
    {
        name: "Baking Workshop",
        category: "Workshop",
        date: "2026-06-20",
        seats: 8
    },
    {
        name: "Football Match",
        category: "Sports",
        date: "2026-06-25",
        seats: 10
    }
];

class Event {
    constructor(name, category, date, seats) {
        this.name = name;
        this.category = category;
        this.date = date;
        this.seats = seats;
    }
}

Event.prototype.checkAvailability = function () {
    return this.seats > 0;
};

function displayEvents(eventList) {
    eventContainer.innerHTML = "";

    eventList.forEach((event) => {

        if (event.seats <= 0) return;

        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <h3>${event.name}</h3>
            <p>Category: ${event.category}</p>
            <p>Date: ${event.date}</p>
            <p>Seats Left: <span>${event.seats}</span></p>

            <button onclick="registerUser('${event.name}')">
                Register
            </button>
        `;

        eventContainer.appendChild(card);
    });
}

displayEvents(events);

function registerUser(eventName) {

    try {

        const selectedEvent = events.find(
            (event) => event.name === eventName
        );

        if (!selectedEvent) {
            throw new Error("Event not found");
        }

        if (selectedEvent.seats <= 0) {
            throw new Error("No seats available");
        }

        selectedEvent.seats--;

        alert(`Registered for ${eventName}`);

        displayEvents(events);

    } catch (error) {
        console.error(error.message);
    }
}

function filterEventsByCategory(category) {

    if (category === "all") {
        displayEvents(events);
        return;
    }

    const filtered = events.filter(
        (event) => event.category === category
    );

    displayEvents(filtered);
}

document
    .querySelector("#categoryFilter")
    .onchange = function () {

    filterEventsByCategory(this.value);
};

document
    .querySelector("#searchBox")
    .addEventListener("keydown", function () {

    const value = this.value.toLowerCase();

    const filtered = events.filter((event) =>
        event.name.toLowerCase().includes(value)
    );

    displayEvents(filtered);
});

function totalRegistrations() {

    let count = 0;

    return function () {
        count++;
        return count;
    };
}

const registrationCounter = totalRegistrations();

document
    .querySelector("#registrationForm")
    .addEventListener("submit", async function (e) {

    e.preventDefault();

    const form = e.target;

    const name = form.elements["name"].value;
    const email = form.elements["email"].value;
    const selectedEvent = form.elements["event"].value;

    let valid = true;

    document.querySelectorAll(".error").forEach(
        (el) => (el.textContent = "")
    );

    if (name === "") {
        document.querySelector("#nameError").textContent =
            "Name is required";
        valid = false;
    }

    if (email === "") {
        document.querySelector("#emailError").textContent =
            "Email is required";
        valid = false;
    }

    if (selectedEvent === "") {
        document.querySelector("#eventError").textContent =
            "Please select event";
        valid = false;
    }

    if (!valid) return;

    document.querySelector("#message").textContent =
        "Submitting...";

    try {

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts",
            {
                method: "POST",
                body: JSON.stringify({
                    name,
                    email,
                    selectedEvent
                }),
                headers: {
                    "Content-type": "application/json"
                }
            }
        );

        if (response.ok) {

            setTimeout(() => {

                document.querySelector("#message").textContent =
                    "Registration Successful";

            }, 1000);

            console.log(
                "Total Registrations:",
                registrationCounter()
            );

        } else {
            throw new Error("Failed");
        }

    } catch (error) {

        document.querySelector("#message").textContent =
            "Registration Failed";

        console.error(error);
    }
});

$("#registerBtn").click(function () {
    $("#message").fadeIn();
});