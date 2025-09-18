// --- Gestion des sections ---
function showSection(id) {
  document.querySelectorAll("section").forEach(sec => {
    sec.classList.add("hidden");
    sec.classList.remove("active");
  });

  const section = document.getElementById(id);
  if (section) {
    section.classList.remove("hidden");
    section.classList.add("active");
  }
}

// --- Charger des recettes aléatoires ---
async function fetchRecipes() {
  const recipesContainer = document.getElementById("recipesContainer");
  recipesContainer.innerHTML = "<p>Chargement...</p>";

  try {
    let recipes = [];

    for (let i = 0; i < 5; i++) {
      const response = await fetch("https://www.themealdb.com/api/json/v1/1/random.php");
      if (!response.ok) throw new Error("Erreur HTTP: " + response.status);
      const data = await response.json();
      if (data.meals && data.meals.length > 0) {
        recipes.push(data.meals[0]);
      }
    }

    recipesContainer.innerHTML = "";
    recipes.forEach(meal => {
      const card = document.createElement("div");
      card.className = "recipe-card";
      card.innerHTML = `
        <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
        <h3>${meal.strMeal}</h3>
        <p><strong>Catégorie:</strong> ${meal.strCategory}</p>
        <p><strong>Pays:</strong> ${meal.strArea}</p>
        <button onclick="alert('${meal.strInstructions.replace(/'/g, "\\'")}')">
          Voir la recette
        </button>
      `;
      recipesContainer.appendChild(card);
    });

    //basculer automatiquement vers la section recettes
    showSection("recipes");

  } catch (err) {
    console.error(err);
    recipesContainer.innerHTML = `<p style="color:red;">Erreur lors du chargement des recettes : ${err.message}</p>`;
  }
}

// --- Initialisation ---
document.addEventListener("DOMContentLoaded", () => {
  // Gestion du bouton "Charger des recettes"
  const btn = document.getElementById("loadRecipesBtn");
  if (btn) {
    btn.addEventListener("click", fetchRecipes);
  }

  // Gestion des liens du menu
  document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      const target = e.target.getAttribute("onclick").match(/'(.+)'/)[1];
      showSection(target);
    });
  });

// creation du dossier data 
const fs = require('fs').promises;
const path = require('path');
const DATA_DIR = path.join(__dirname, 'data');

async function ensureDataDir() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
  } catch (err) {
    console.error("Erreur lors de la création du dossier data :", err);
  }
}
ensureDataDir();

});


