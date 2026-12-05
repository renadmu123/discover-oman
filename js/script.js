/* Destinations page */

// Show or hide each place. "block" = show, "none" = hide.
// The last value is the id of the button that was clicked.
function showPlaces(salalah, wadiShab, wahiba, nizwa, buttonId) {
  document.getElementById("salalah").style.display = salalah;
  document.getElementById("wadi-shab").style.display = wadiShab;
  document.getElementById("wahiba").style.display = wahiba;
  document.getElementById("nizwa-fort").style.display = nizwa;

  // Make all buttons white again, then make the clicked one blue
  document.getElementById("btn-all").className = "filter-btn";
  document.getElementById("btn-sea").className = "filter-btn";
  document.getElementById("btn-desert").className = "filter-btn";
  document.getElementById("btn-mountains").className = "filter-btn";
  document.getElementById(buttonId).className = "filter-btn selected";
}


/* Tours & Events page */

// Show or hide the tours part and the events part
function showSections(tours, events, buttonId) {
  document.getElementById("tours-section").style.display = tours;
  document.getElementById("events-section").style.display = events;

  document.getElementById("show-all").className = "filter-btn";
  document.getElementById("show-tours").className = "filter-btn";
  document.getElementById("show-events").className = "filter-btn";
  document.getElementById(buttonId).className = "filter-btn selected";
}


/* Book Now page */

// Total price = price of the chosen trip x number of people
function updateTotal() {
  var price = Number(document.getElementById("trip").value);
  var people = Number(document.getElementById("people-count").textContent);
  document.getElementById("total").textContent = price * people + " OMR";
}

// + button: add one person (10 people at most)
function addPerson() {
  var people = Number(document.getElementById("people-count").textContent);
  if (people < 10) {
    document.getElementById("people-count").textContent = people + 1;
    updateTotal();
  }
}

// - button: remove one person (1 person at least)
function removePerson() {
  var people = Number(document.getElementById("people-count").textContent);
  if (people > 1) {
    document.getElementById("people-count").textContent = people - 1;
    updateTotal();
  }
}

// Runs after the browser has checked the required fields.
// Shows the thank you message. "return false" stops the page from reloading.
function confirmBooking() {
  document.getElementById("confirmation").style.display = "flex";
  return false;
}
