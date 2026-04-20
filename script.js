
function updateClock() {
    let now = new Date();
    let time = now.toLocaleTimeString();

    let clock = document.getElementById("clock");
    if (clock) clock.innerText = time;
}
setInterval(updateClock, 1000);

function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}


function saveName() {
    let name = prompt("Enter your name:");
    if (name) {
        localStorage.setItem("username", name);
        document.getElementById("welcomeUser").innerText = "Welcome " + name;
    }
}


window.onload = function () {
    let user = localStorage.getItem("username");
    if (user && document.getElementById("welcomeUser")) {
        document.getElementById("welcomeUser").innerText = "Welcome " + user;
    }

    highlightToday();
};


function searchCourse() {
    let input = document.getElementById("search").value.toLowerCase();
    let items = document.querySelectorAll("ul li");

    items.forEach(item => {
        if (item.innerText.toLowerCase().includes(input)) {
            item.style.display = "list-item";
        } else {
            item.style.display = "none";
        }
    });
}


function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if (name === "" || email === "") {
        alert("Please fill all fields!");
        return false;
    }

    if (!email.includes("@")) {
        alert("Enter valid email!");
        return false;
    }

    alert("Message sent successfully!");
    return true;
}


function highlightToday() {
    let days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
    let today = days[new Date().getDay()];

    let rows = document.querySelectorAll("table tr");

    rows.forEach(row => {
        if (row.innerText.includes(today)) {
            row.style.backgroundColor = "#ffeb3b";
        }
    });
}