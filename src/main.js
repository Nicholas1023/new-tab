const API_KEY = import.meta.env.VITE_NASA_API_KEY;

let date = new Date();
date.setDate(date.getDate() - 1); 
let day = date.getDate();
let year = String(date.getFullYear()).slice(2);
let month = date.getMonth() + 1;
let currentPin = JSON.parse(localStorage.getItem("pinned")) || [];
currentPin.forEach(URLtoPin => {
    let pinNew = document.createElement("a");
    pinNew.innerHTML = `<img src="${URLtoPin}/favicon.ico">`;
    pinNew.href = URLtoPin;
    pinNew.className = "pinned-item";
    document.getElementById("pinned").appendChild(pinNew);
});

fetch(`https://science.nasa.gov/wp-json/wp/v2/apod-basic/${year}${month}${String(day).padStart(2, '0')}?api_key=${API_KEY}`).then(response => response.json()).then(data => {
    document.body.background=data.hdurl;
    if (data.copyright != undefined) {
        document.getElementById("imageCopyright").innerHTML=`Attribution: Background image from NASA APOD API. Image copyright: ${data.copyright}`;
    };
});

let searchEngine = document.getElementById("searchURL");
if (localStorage.getItem("searchEngine")) {
    searchEngine.value = localStorage.getItem("searchEngine");
};
document.getElementById("searchBar").placeholder = `Search anything on ${searchEngine.options[searchEngine.selectedIndex].text}...`;

searchEngine.addEventListener("change", function(e) {
    document.getElementById("searchBar").placeholder = `Search anything on ${e.target.options[e.target.selectedIndex].text}...`;
    localStorage.setItem("searchEngine", e.target.value);
});

document.getElementById("searchForm").addEventListener("submit", function(e) {
    e.preventDefault();
});

document.getElementById("pinnedForm").addEventListener("submit", function(e) {
    e.preventDefault();
})

document.getElementById("add").addEventListener("click", function() {
    if (document.getElementById("pinnedURL").value != "") {
        let pinNew = document.createElement("a");
        pinNew.innerHTML = `<img src="${document.getElementById("pinnedURL").value}/favicon.ico">`;
        pinNew.href = document.getElementById("pinnedURL").value;
        pinNew.className = "pinned-item";
        document.getElementById("pinned").appendChild(pinNew);
        currentPin.push(document.getElementById("pinnedURL").value);
        localStorage.setItem("pinned", JSON.stringify(currentPin));
    }
});

function time() {
    let displayDate = new Date();
    month = displayDate.getMonth() + 1;
    let monthName = "";
    if (month == 1) {
        monthName = "January";
    } else if (month == 2) {
        monthName = "February";
    } else if (month == 3) {
        monthName = "March";
    } else if (month == 4) {
        monthName = "April";
    } else if (month == 5) {
        monthName = "May";
    } else if (month == 6) {
        monthName = "June";
    } else if (month == 7) {
        monthName = "July";
    } else if (month == 8) {
        monthName = "August";
    } else if (month == 9) {
        monthName = "September";
    } else if (month == 10) {
        monthName = "October";
    } else if (month == 11) {
        monthName = "November";
    } else if (month == 12) {
        monthName = "December";
    }
    document.getElementById("time").innerHTML = `${displayDate.getDate()} ${monthName} ${displayDate.getFullYear()}, ${displayDate.toLocaleTimeString()}`;
};

setInterval(time, 500);