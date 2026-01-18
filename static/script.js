const recipes = [
  {
    name: "Chicken Biryani",
    difficulty: "Medium",
    time: "90 mins",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1604908177522-040e02c4f08c",
    ingredients: ["Basmati rice", "Chicken", "Onions", "Curd"],
    additions: ["Mint", "Coriander", "Green chilies"],
    toppings: ["Fried onions", "Saffron milk"],
    steps: [
      "Marinate chicken for 1 hour",
      "Cook rice till 70% done",
      "Prepare chicken masala",
      "Layer rice and chicken",
      "Dum cook for 25 minutes"
    ],
    nutrition: "Calories: 480 kcal | Protein: 30g | Fat: 20g",
    reviews: ["Restaurant-style taste!", "Very clear steps"]
  },

  {
    name: "Vegetable Pasta",
    difficulty: "Easy",
    time: "30 mins",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1525755662778-989d0524087e",
    ingredients: ["Pasta", "Tomato", "Garlic"],
    additions: ["Olive oil", "Herbs"],
    toppings: ["Cheese", "Olives"],
    steps: [
      "Boil pasta",
      "Prepare sauce",
      "Mix pasta and sauce",
      "Serve hot"
    ],
    nutrition: "Calories: 350 kcal | Protein: 12g | Fat: 10g",
    reviews: ["Quick and tasty", "Perfect for beginners"]
  }
];

const container = document.getElementById("recipeContainer");

recipes.forEach((r, i) => {
  container.innerHTML += `
    <div class="card">
      <img src="${r.image}">
      <div class="card-content">
        <h3>${r.name}</h3>
        <p class="meta">⭐ ${r.rating} | ${r.difficulty} | ⏱ ${r.time}</p>
        <button onclick="openModal(${i})">View Recipe</button>
      </div>
    </div>
  `;
});

function openModal(index) {
  const r = recipes[index];
  document.getElementById("modal").style.display = "flex";
  document.getElementById("modalTitle").innerText = r.name;

  document.getElementById("modalBody").innerHTML = `
    <h4>Ingredients</h4>
    <ul>${r.ingredients.map(i => `<li>${i}</li>`).join("")}</ul>

    <h4>Additional Elements</h4>
    <ul>${r.additions.map(a => `<li>${a}</li>`).join("")}</ul>

    <h4>Toppings</h4>
    <ul>${r.toppings.map(t => `<li>${t}</li>`).join("")}</ul>

    <h4>Step-by-Step Instructions</h4>
    <ol>${r.steps.map(s => `<li>${s}</li>`).join("")}</ol>

    <h4>Nutrition</h4>
    <p>${r.nutrition}</p>

    <h4>User Reviews</h4>
    <ul>${r.reviews.map(rv => `<li>${rv}</li>`).join("")}</ul>
  `;
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}
