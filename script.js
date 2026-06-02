document.addEventListener("DOMContentLoaded", function () {

    // CLOCK
    const clock = document.getElementById("clock");

    function updateClock() {
        if(clock){
            clock.innerHTML = new Date().toLocaleString();
        }
    }

    updateClock();
    setInterval(updateClock,1000);


    // COUNTER
    const counter = document.getElementById("toolCounter");

    if(counter){

        let count = 0;

        const interval = setInterval(() => {

            count++;

            counter.innerHTML = count + "+";

            if(count >= 120){
                clearInterval(interval);
            }

        },20);
    }


    // MAP
    if(typeof L !== "undefined" && document.getElementById("map")){

        const map = L.map("map").setView([20.5937,78.9629],5);

        L.tileLayer(
            "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
            {
                attribution:"© OpenStreetMap"
            }
        ).addTo(map);

        L.marker([28.6139,77.2090])
        .addTo(map)
        .bindPopup("New Delhi");

        L.marker([19.0760,72.8777])
        .addTo(map)
        .bindPopup("Mumbai");

        L.marker([22.5726,88.3639])
        .addTo(map)
        .bindPopup("Kolkata");

        setTimeout(() => {
            map.invalidateSize();
        },500);
    }


    // QUOTES
    const quotes = [
        "Threat intelligence transforms data into actionable insights.",
        "OSINT is the backbone of modern investigations.",
        "Every digital footprint tells a story.",
        "Cybersecurity begins with visibility.",
        "Open source data powers intelligence."
    ];

    const quote = document.getElementById("quote");

    if(quote){

        let index = 0;

        quote.innerHTML = quotes[0];

        setInterval(() => {

            index = (index + 1) % quotes.length;

            quote.innerHTML = quotes[index];

        },4000);

    }

});