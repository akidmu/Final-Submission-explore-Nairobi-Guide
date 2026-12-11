// Nairobi City Guide — browser-side interactions using plain JavaScript and the DOM.
const attractions = [
  {id:"nairobi-national-park",name:"Nairobi National Park",category:"Wildlife",area:"South of the city",description:"A remarkable wildlife reserve where open grassland and animals sit against the backdrop of Nairobi's skyline.",image:"https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=900&q=80",details:"Visitors may see wildlife such as giraffes, zebras, rhinos and lions, although sightings are never guaranteed. Check Kenya Wildlife Service for current entry fees, opening hours and visitor guidance."},
  {id:"giraffe-centre",name:"Giraffe Centre",category:"Wildlife",area:"Lang'ata",description:"A conservation and education centre where visitors can learn about the endangered Rothschild's giraffe.",image:"https://images.unsplash.com/photo-1547721064-da6cfb341d50?auto=format&fit=crop&w=900&q=80",details:"The centre focuses on conservation education. Check its official website for current visitor arrangements, opening times and ticket information."},
  {id:"karura-forest",name:"Karura Forest",category:"Park",area:"Northern Nairobi",description:"A peaceful green escape with walking and cycling trails, streams and plenty of places to slow down.",image:"https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=80",details:"There are several entrances and different trail options. Check the Friends of Karura Forest website for access information, fees and current conditions."},
  {id:"nairobi-national-museum",name:"Nairobi National Museum",category:"Museum",area:"Museum Hill",description:"A good place to explore Kenya's heritage, art, culture and natural history under one roof.",image:"https://images.unsplash.com/photo-1566127992631-137a642a90f4?auto=format&fit=crop&w=900&q=80",details:"The museum is part of the National Museums of Kenya. Check the official site for current exhibitions, opening hours and admission details."},
  {id:"karen-blixen-museum",name:"Karen Blixen Museum",category:"Museum",area:"Karen",description:"A historic house museum connected with the life and writing of Karen Blixen, set in the leafy Karen area.",image:"https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=900&q=80",details:"The museum offers a look at a particular chapter of Kenya's colonial-era history. Consider the historical context and check current guided-tour arrangements before visiting."},
  {id:"maasai-market",name:"Maasai Market",category:"Culture",area:"Various locations",description:"A colourful open-air market experience known for handmade crafts, jewellery, fabrics and souvenirs.",image:"https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=900&q=80",details:"The market moves between locations on different days. Confirm the current venue before travelling, ask permission before photographing people, and agree prices respectfully."},
  {id:"nairobi-railway-museum",name:"Nairobi Railway Museum",category:"Museum",area:"Central Nairobi",description:"A historic museum showcasing Kenya's railway heritage through locomotives, coaches and railway memorabilia.",image:"https://images.unsplash.com/photo-1516939884455-1445c8652f83?auto=format&fit=crop&w=900&q=80",details:"The museum is close to Nairobi Railway Station. Check the National Museums of Kenya website for current opening hours, admission fees and guided-tour availability."},
  {id:"bomas-of-kenya",name:"Bomas of Kenya",category:"Culture",area:"Lang'ata",description:"A lively cultural centre presenting traditional homesteads, music and dances from different Kenyan communities.",image:"https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=900&q=80",details:"Performances and programmes can vary by day. Check the official Bomas of Kenya schedule before visiting and arrive early for popular cultural shows."},
  {id:"uhuru-park",name:"Uhuru Park",category:"Park",area:"Central Nairobi",description:"A familiar city green space where people meet, relax and take a break from the surrounding traffic.",image:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",details:"The park has been an important public gathering space in Nairobi. Check current access arrangements and follow any posted safety guidance."},
  {id:"david-sheldrick",name:"Sheldrick Wildlife Trust",category:"Wildlife",area:"Nairobi National Park area",description:"A wildlife conservation organisation widely known for its elephant orphan rescue and rehabilitation work.",image:"https://images.unsplash.com/photo-1564760055775-d63b17a55c44?auto=format&fit=crop&w=900&q=80",details:"Public visits and viewing sessions are subject to the organisation's current booking rules. Visit the official Sheldrick Wildlife Trust website before planning your visit."}
];

const storageKey = "nairobiGuideFavourites";
function getFavourites() {
  try { return JSON.parse(localStorage.getItem(storageKey)) || []; }
  catch (error) { return []; }
}
function saveFavourites(ids) {
  localStorage.setItem(storageKey, JSON.stringify(ids));
  updateFavouriteCounts();
}
function updateFavouriteCounts() {
  const count = getFavourites().length;
  document.querySelectorAll("[data-favourite-count]").forEach(el => { el.textContent = count; });
}
function makeCard(place) {
  const saved = getFavourites().includes(place.id);
  const article = document.createElement("article");
  article.className = "attraction-card";
  article.innerHTML = `
    <img class="card-image" src="${place.image}" alt="${place.name}" loading="lazy">
    <div class="card-body">
      <div class="card-meta"><span>${place.category}</span><span class="card-area">${place.area}</span></div>
      <h3>${place.name}</h3><p>${place.description}</p>
      <div class="card-actions">
        <button class="small-button details-button" type="button" aria-expanded="false">More about this place</button>
        <button class="small-button favourite-button ${saved ? "saved" : ""}" type="button" aria-pressed="${saved}">${saved ? "♥ Saved" : "♡ Add to my places"}</button>
      </div>
      <p class="detail-text" hidden>${place.details}</p>
    </div>`;
  const detailsButton = article.querySelector(".details-button");
  const detailText = article.querySelector(".detail-text");
  detailsButton.addEventListener("click", () => {
    const opening = detailText.hidden;
    detailText.hidden = !opening;
    detailsButton.setAttribute("aria-expanded", String(opening));
    detailsButton.textContent = opening ? "Show less" : "More about this place";
  });
  const favouriteButton = article.querySelector(".favourite-button");
  favouriteButton.addEventListener("click", () => {
    let ids = getFavourites();
    if (ids.includes(place.id)) ids = ids.filter(id => id !== place.id);
    else ids.push(place.id);
    saveFavourites(ids);
    const isSaved = ids.includes(place.id);
    favouriteButton.classList.toggle("saved", isSaved);
    favouriteButton.setAttribute("aria-pressed", String(isSaved));
    favouriteButton.textContent = isSaved ? "♥ Saved" : "♡ Add to my places";
    if (document.getElementById("favourites-list")) renderFavourites();
  });
  return article;
}
function renderCards(container, places) {
  if (!container) return;
  container.replaceChildren(...places.map(makeCard));
}
function initialiseAttractions() {
  const list = document.getElementById("attraction-list");
  if (!list) return;
  const search = document.getElementById("attraction-search");
  const status = document.getElementById("results-status");
  const noResults = document.getElementById("no-results");
  let activeFilter = "all";
  function applyFilters() {
    const term = search.value.trim().toLowerCase();
    const filtered = attractions.filter(place => {
      const matchesCategory = activeFilter === "all" || place.category === activeFilter;
      const searchable = `${place.name} ${place.category} ${place.area} ${place.description}`.toLowerCase();
      return matchesCategory && searchable.includes(term);
    });
    renderCards(list, filtered);
    status.textContent = `${filtered.length} ${filtered.length === 1 ? "place" : "places"} found`;
    noResults.hidden = filtered.length !== 0;
  }
  search.addEventListener("input", applyFilters);
  document.querySelectorAll("[data-filter]").forEach(button => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter;
      document.querySelectorAll("[data-filter]").forEach(item => {
        const selected = item === button;
        item.classList.toggle("active", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      applyFilters();
    });
  });
  applyFilters();
}
function renderFavourites() {
  const list = document.getElementById("favourites-list");
  if (!list) return;
  const ids = getFavourites();
  const savedPlaces = attractions.filter(place => ids.includes(place.id));
  renderCards(list, savedPlaces);
  const empty = document.getElementById("favourites-empty");
  if (empty) empty.hidden = savedPlaces.length > 0;
}
function initialiseContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;
  form.addEventListener("submit", event => {
    event.preventDefault();
    const name = document.getElementById("full-name");
    const email = document.getElementById("email");
    const topic = document.getElementById("contact-topic");
    const message = document.getElementById("message");
    const status = document.getElementById("form-status");
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
    const checks = [
      [name.value.trim().length >= 2, "name-error", "Please enter your name (at least 2 characters)."],
      [validEmail, "email-error", "Please enter a valid email address."],
      [topic && topic.value !== "", "topic-error", "Please choose a topic."],
      [message.value.trim().length >= 10, "message-error", "Please write a little more (at least 10 characters)."]
    ];
    let valid = true;
    checks.forEach(([passed, id, errorText]) => {
      document.getElementById(id).textContent = passed ? "" : errorText;
      if (!passed) valid = false;
    });
    status.classList.toggle("error", !valid);
    status.textContent = valid ? "Thanks — your details look good. This demo form does not send messages." : "A couple of details need attention. Please check the fields above.";
  });
}
function initialiseMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("primary-nav");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!expanded));
    nav.classList.toggle("open", !expanded);
    toggle.setAttribute("aria-label", expanded ? "Open navigation" : "Close navigation");
  });
}
document.addEventListener("DOMContentLoaded", () => {
  updateFavouriteCounts();
  initialiseMenu();
  renderCards(document.getElementById("featured-attractions"), attractions.slice(0, 3));
  initialiseAttractions();
  renderFavourites();
  initialiseContactForm();
});
