// 1. FILTER RESTAURANTS USING THE SEARCH BAR
const searchForm = document.querySelector(".search-box");
const foodDropdown = document.getElementById("food-type");
const locationInput = document.getElementById("location");
const restaurantCards = document.querySelectorAll(".restaurant-card");

function filterRestaurants(selectedFood) {
  const choice = selectedFood.toLowerCase();

  restaurantCards.forEach(function (card) {
    const cardText = card.textContent.toLowerCase();

    if (choice === "anything delicious" || choice === "all" || cardText.includes(choice)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

// Run filter when "Explore food" is clicked
if (searchForm) {
  searchForm.addEventListener("submit", function (event) {
    event.preventDefault(); // Stops page jump so you can see the result
    filterRestaurants(foodDropdown.value);

    // Smooth scroll down to the restaurants section
    document.getElementById("restaurants").scrollIntoView({ behavior: "smooth" });
  });
}

// 2. FILTER WHEN CLICKING CATEGORY CARDS ("What are you craving?")
const categoryCards = document.querySelectorAll(".category-card");

categoryCards.forEach(function (card) {
  card.addEventListener("click", function () {
    const categoryName = card.querySelector("span").textContent;
    filterRestaurants(categoryName);
  });
});

// Reset filter when clicking "See all" or "All menus"
const seeAllLinks = document.querySelectorAll(".text-link");
seeAllLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    filterRestaurants("all");
  });
});

// 3. CLICK AN OFFER CARD TO COPY / CLAIM DEAL
const offerCards = document.querySelectorAll(".offer-card");

offerCards.forEach(function (offer) {
  offer.style.cursor = "pointer";
  offer.addEventListener("click", function () {
    const dealTitle = offer.querySelector("h3").textContent;
    alert("Offer unlocked: " + dealTitle + "! Use code YUMMY20 at checkout.");
  });
});

// 4. NEWSLETTER SIGN-UP ALERT
const subscribeForm = document.querySelector(".subscribe-form");
const emailInput = document.getElementById("email");

if (subscribeForm) {
  subscribeForm.addEventListener("submit", function (event) {
    event.preventDefault();
    alert("Thanks for joining Yummy! Updates will be sent to " + emailInput.value);
    emailInput.value = "";
  });
}