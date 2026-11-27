/* ==========================================================
   Eleanor & Evan
   Guest Concierge
   Version 2
   Part 1
========================================================== */

let guests = [];

/* ---------------------------------------------------------
   Load Guest Data
--------------------------------------------------------- */

async function loadGuests() {

    try {

        const response = await fetch("guests.json");

        guests = await response.json();

    } catch (err) {

        console.error(err);

        byId("errorMessage").textContent =
            "Unable to load guest information.";

    }

}

/* ---------------------------------------------------------
   Helpers
--------------------------------------------------------- */

function byId(id){

    return document.getElementById(id);

}

function clean(value){

    if(value===undefined || value===null){

        return "";

    }

    return String(value).trim();

}

function isSelfArranged(value){

    value = clean(value).toUpperCase();

    return value === "" || value === "N/A";

}


/* ---------------------------------------------------------
   Hotel Configuration
--------------------------------------------------------- */
function getHotel(hotel){

    hotel = clean(hotel).toLowerCase();

    if(hotel.includes("moven")){

        return{
            name:"Mövenpick Resort Khao Yai",
            checkinTime:"3:00 PM",
            checkoutTime:"12:00 PM",
            arrivalShuttle:"11:30 AM"
        };

    }

    if(hotel.includes("grand")){

        return{
            name:"Grand Wara Resort",
            checkinTime:"2:00 PM",
            checkoutTime:"12:00 PM",
            arrivalShuttle:"11:00 AM"
        };

    }

    return null;

}

/* ---------------------------------------------------------
   Find Guest
--------------------------------------------------------- */

function findGuest(name){

    name = clean(name).toLowerCase();

    return guests.find(g=>{

        return clean(g.name).toLowerCase()===name || (g.alias && clean(g.alias).toLowerCase()===name);

    });

}

/* ==========================================================
   Render Itinerary
   Part 2
========================================================== */

function showItinerary(guest){
 const hotel=getHotel(guest.hotel), grand=guest.hotel==='Grand Wara';
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const row=(label,value)=>`<div class="row"><span>${esc(label)}</span><span>${esc(value)}</span></div>`;
 byId('welcomeName').textContent=`Welcome, ${guest.name}`;
 byId('hotelName').textContent=hotel?hotel.name:'Self-arranged';
 byId('stayDates').style.display='none';
 for(const id of ['checkin','checkout']) byId(id).parentElement.style.display=hotel && (id!=='checkout' || guest.checkout)?'flex':'none';
 byId('checkin').textContent=hotel?`${guest.checkin} December 2026 • From ${hotel.checkinTime}`:'';
 byId('checkout').textContent=hotel && guest.checkout?`${guest.checkout} December 2026 • By ${hotel.checkoutTime}`:'';
 const a=guest.arrival;
 byId('arrivalDetails').innerHTML=a?'<p>Your transportation to Khao Yai has been arranged for you.</p>'+row('Date',`${a.date} December 2026`)+row('Departure',a.time)+row('Meeting Point',a.airport?'Suvarnabhumi Airport (BKK), Level 2 (Arrivals), just past Door 4, inside the passenger terminal.':a.location)+(a.airport?`<p>Our designated airport greeters will be waiting with our wedding sign to welcome you and guide you to your vehicle.</p><p><strong>Airport Greeters (WhatsApp)</strong></p><p><a href="https://wa.me/66656453655">Khun Wut: +66 65 645 3655</a></p><p><a href="https://wa.me/66809727188">Khun Lek: +66 80 972 7188</a></p>`:'')+(a.time.includes('to follow')?'':'<p class="transport-note">Please arrive at least 15 minutes before your scheduled departure.</p>'): '<p>Self-arranged</p>';
 byId('airportHelp').style.display=a?.airport?'block':'none';
 byId('weddingTransfer').style.display=grand?'block':'none';
 byId('morningAfter').style.display=hotel?'block':'none';
 byId('morningDetails').innerHTML=grand?`<p>Breakfast is included with your stay at Grand Wara.</p><p>For those who would like to explore a little more of Khao Yai, we've also arranged complimentary shuttles to the nearby MAA Café, where we hope to see you!</p><p>Shuttles will operate every 15 minutes between Grand Wara and MAA Café from 9:00 AM, with the final return shuttle departing MAA Café at 11:30 AM.</p>${guest.checkout!==20?'':'<p>Please remember to allow sufficient time for check-out and luggage collection for your journey.</p>'}`:`<p>Breakfast is included with your stay at Mövenpick Khao Yai.</p><p>We hope to catch some of you over breakfast before you head off!</p>${guest.checkout!==20?'':'<p>Please allow sufficient time for check-out before your scheduled departure.</p>'}`;
 const d=guest.departure;
 byId('returnHeading').textContent=guest.extended?'Your Onward Journey':'Your Return Transfer';
 byId('returnDetails').innerHTML=d?'<p>We have arranged your return transportation as follows:</p>'+row('Date','20 December 2026')+row('Departure',d.time)+row('Pick-up',d.location)+row('Destination',d.destination)+'<p>Please be ready at your designated meeting point at least 15 minutes before departure.</p><p>We hope you\'ve had a wonderful weekend celebrating with us. Safe travels!</p>':row('Date','20 December 2026')+row('Transport','Self-arranged')+(guest.extended?'<p>We hope you enjoy the rest of your time in Khao Yai!</p>':'');
/* ----------------------------------
   Extend Your Stay
----------------------------------- */

const extendStay = byId("extendStayText");

if (hotel && hotel.name.includes("Grand Wara")) {

   extendStay.innerHTML = `
    If you'd like to extend your stay at Grand Wara Resort,
    please contact Khun Air, the English-speaking owner, via Line.

    <p class="contact-line">
        <strong>Line ID:</strong>
        Airsununta / +66 81 696 3790
    </p>
`;
   
} else {

extendStay.innerHTML = `
If you'd like to make a reservation or extend your stay at
<strong>Mövenpick Resort Khao Yai</strong>, please contact the
reservations team directly to receive the preferential wedding rates.

<div class="contact-block">

    <p class="contact-line">
        <strong>Email:&nbsp;</strong>
        <a href="mailto:Resort.KhaoYai.Reservation@movenpick.com">
            Resort.KhaoYai.Reservation@movenpick.com
        </a>
    </p>

    <p class="contact-line">
        <strong>Mention:&nbsp;</strong>
        <span class="wedding-reference">
            "Eleanor &amp; Evan's Wedding – 19 December 2026"
        </span>
    </p>

</div>
`;}
    /* ----------------------------------
       Screen Transition
    ----------------------------------- */

    byId("searchScreen").classList.add("hidden");
    byId("searchScreen").classList.remove("active");

    byId("itineraryScreen").classList.remove("hidden");
    byId("itineraryScreen").classList.add("active");

   window.scrollTo(0, 0);

}

/* ==========================================================
   Eleanor & Evan
   Guest Concierge
   Version 2
   Part 3
========================================================== */

/* ---------------------------------------------------------
   Search
--------------------------------------------------------- */

function searchGuest(){

    byId("errorMessage").textContent = "";

    const input = clean(byId("guestInput").value);

    if(input===""){

        byId("errorMessage").textContent =
            "Please enter your reservation name.";

        return;

    }

    const guest = findGuest(input);

    if(!guest){

        byId("errorMessage").textContent =
            "We couldn't find a reservation under that name. Please try again or contact us if you need assistance.";

        return;

    }

    showItinerary(guest);

}


/* ---------------------------------------------------------
   Return Home
--------------------------------------------------------- */

function returnHome(){

    byId("itineraryScreen").classList.add("hidden");
    byId("itineraryScreen").classList.remove("active");

    byId("searchScreen").classList.remove("hidden");
    byId("searchScreen").classList.add("active");

    byId("guestInput").value = "";

    byId("errorMessage").textContent = "";

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

}


/* ---------------------------------------------------------
   Initialise
--------------------------------------------------------- */

async function initialise(){

    await loadGuests();

    const input = byId("guestInput");

    const searchButton = byId("searchButton");

    const backButton = byId("backButton");

    /* Search Button */

    searchButton.addEventListener(

        "click",

        function(){

            searchGuest();

        }

    );

    /* Press Enter */

    input.addEventListener(

        "keydown",

        function(event){

            if(event.key==="Enter"){

                event.preventDefault();

                searchGuest();

            }

        }

    );

    /* Back Button */

    backButton.addEventListener(

        "click",

        function(){

            returnHome();

        }

    );

}
const websiteButton = byId("websiteButton");

websiteButton.addEventListener(

    "click",

    function(){

        window.open(
            "https://mariamlol.my.canva.site/elevan-invite",
            "_blank"
        );

    }

);

/* ---------------------------------------------------------
   Start App
--------------------------------------------------------- */

document.addEventListener(

    "DOMContentLoaded",

    function(){

        initialise();

    }

);
