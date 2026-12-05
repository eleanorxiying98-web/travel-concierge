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

        const response = await fetch("guests.json?v=20261205");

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
 const hotel=getHotel(guest.hotel), grand=guest.hotel==='Grand Wara', cafeGuest=grand || /^corneles\s+d['’]?silva$/i.test(clean(guest.name));
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const row=(label,value)=>`<div class="row"><span>${esc(label)}</span><span>${esc(value)}</span></div>`;
 byId('welcomeName').textContent=`Welcome, ${guest.name}`;
 byId('hotelName').textContent=hotel?hotel.name:'Self-arranged';
 byId('hotelName').classList.toggle('self-arranged',!hotel);
 byId('stayDates').style.display='none';
 for(const id of ['checkin','checkout']) byId(id).parentElement.style.display=hotel && (id!=='checkout' || guest.checkout)?'flex':'none';
 byId('checkin').textContent=hotel?`${guest.checkin} December 2026 • From ${hotel.checkinTime}`:'';
 byId('checkout').textContent=hotel && guest.checkout?`${guest.checkout} December 2026 • By ${hotel.checkoutTime}`:'';
 const pickupRow=(label,value)=>{const [name,...address]=String(value??'').split('\n'); return `<div class="pickup-block"><div class="timing-label">${esc(label)}</div><div class="pickup-value">${esc(name)}</div>${address.length?`<div class="pickup-address">${esc(address.join(' '))}</div>`:''}</div>`;};
 const a=guest.arrival;
 byId('arrivalDetails').innerHTML=a?'<p>Your transportation to Khao Yai has been arranged for you.</p>'+row('Date',`${a.date} December 2026`)+row('Departure',a.time)+(a.car?row('Assigned Vehicle',`Car ${a.car}`):'')+(a.airport?`<div class="pickup-block"><div class="timing-label">Meeting Point</div><div class="pickup-value">Suvarnabhumi Airport (BKK)</div><div class="pickup-address">Passenger Terminal</div>${row('Level','2 – Arrivals')}${row('Door','4')}<p class="transport-note">Just past Door 4, inside the terminal.</p></div>`:pickupRow('Meeting Point',a.location))+(a.airport?`${a.car?`<div class="airport-sign"><div class="timing-label">Your Pick-up Sign</div><p>Please look out for the sign below. Our airport greeters will guide you to your assigned vehicle.</p><img src="images/airport-car-${a.car}.png" alt="Wedding airport pick-up sign for Car ${a.car}" width="550" height="630"></div>`:`<p>Our designated airport greeters will be waiting with our wedding sign to welcome you and guide you to your vehicle.</p>`}<p class="transport-note">Please arrive at least 15 minutes before your scheduled departure.</p><div class="greeter-block"><div class="timing-label">Airport Pickup Assistance</div><p>If you have difficulty locating your assigned vehicle or meeting point, please contact our airport greeter via <a href="https://wa.me/qr/MRXMW5ZGCKM4E1?s=r" target="_blank" rel="noopener noreferrer">WhatsApp</a>.</p><a href="https://wa.me/qr/MRXMW5ZGCKM4E1?s=r" target="_blank" rel="noopener noreferrer"><img src="images/airport-greeter-whatsapp.png" alt="Airport Greeter WhatsApp QR code" width="144" height="144" style="display:block;width:144px;max-width:100%;height:auto;margin:12px auto;"></a></div>`:'')+(a.airport||a.time.includes('to follow')?'':'<p class="transport-note">Please arrive at least 15 minutes before your scheduled departure.</p>'): '<p>Self-arranged</p>';
 byId('weddingTransfer').style.display=grand?'block':'none';
 byId('morningAfter').style.display=(hotel||cafeGuest)?'block':'none';
 byId('morningDetails').innerHTML=cafeGuest?`${grand?'<p>Breakfast is included with your stay at Grand Wara.</p>':''}<p>For those who would like to explore a little more of Khao Yai, we've also arranged complimentary shuttles to the nearby <a href="https://www.instagram.com/maa___khaoyai/" target="_blank" rel="noopener noreferrer">MAA Café</a>, where we hope to see you!</p><div class="timing-block"><div class="timing-label">To MAA Café</div><div class="timing-value">9:00 AM – 10:30 AM</div><p>Shuttles depart Grand Wara every 15 minutes.</p></div><div class="timing-block"><div class="timing-label">Return to Grand Wara</div><div class="timing-value">10:00 AM – 11:30 AM</div><p>Return shuttles depart MAA Café every 15 minutes.</p></div>${!grand||guest.checkout!==20?'':'<p class="transport-note">Please remember to allow sufficient time for check-out and luggage collection for your journey.</p>'}`:`<p>Breakfast is included with your stay at Mövenpick Khao Yai where we hope to catch you over breakfast before you head off.</p>${guest.checkout!==20?'':'<p class="transport-note">Please allow sufficient time for check-out before your scheduled departure.</p>'}`;
 const d=guest.departure;
 byId('returnHeading').textContent=guest.extended?'Your Onward Journey':'Your Return Transfer';
 byId('returnDetails').innerHTML=d?'<p>We have arranged your return transportation as follows:</p>'+row('Date','20 December 2026')+row('Departure',d.time)+row('Pick-up',d.location)+row('Destination',d.destination)+'<p class="transport-note">Please be ready at your designated meeting point at least 15 minutes before departure.</p>':row('Date','20 December 2026')+row('Transport','Self-arranged')+(guest.extended?'<p>We hope you enjoy the rest of your time in Khao Yai!</p>':'');
 const contact=byId('hotelContact');
 contact.style.display=hotel?'block':'none';
 contact.innerHTML=!hotel?'':grand?`<h3>During Your Stay</h3><p>For assistance with your accommodation at Grand Wara, please contact Khun Air, the English-speaking owner, via <a href="https://line.me/ti/p/FhWkKRw3PW" target="_blank" rel="noopener noreferrer">LINE</a>.</p>`:`<h3>During Your Stay</h3><p>For assistance with your accommodation, please contact the hotel at <a href="mailto:Resort.KhaoYai.Reservation@movenpick.com">Resort.KhaoYai.Reservation@movenpick.com</a></p>`;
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
