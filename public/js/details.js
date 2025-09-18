document.addEventListener("DOMContentLoaded", async () => {
  const urlParams = new URLSearchParams(window.location.search);
  const id = urlParams.get("id");
  if (!id) return;

  try {
    // On utilise fetch=:id pour sauvegarder le JSON
    await fetch(`/fetch=${id}`);
    // Puis on le lit depuis /data/:id
    const response = await fetch(`/data/${id}`);
    const data = await response.json();

    if (!data.meals || !data.meals[0]) {
      document.getElementById("recipe-name").textContent = "Recette introuvable.";
      return;
    }

    const meal = data.meals[0];
    document.getElementById("recipe-name").textContent = meal.strMeal;
    document.getElementById("recipe-img").src = meal.strMealThumb;
    document.getElementById("recipe-img").alt = meal.strMeal;
    document.getElementById("instructions").textContent = meal.strInstructions;

    const ul = document.getElementById("ingredients-list");
    ul.innerHTML = "";
    for (let i = 1; i <= 20; i++) {
      const ingredient = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${i}`];
      if (ingredient && ingredient.trim()) {
        const li = document.createElement("li");
        li.textContent = `${ingredient} - ${measure}`;
        ul.appendChild(li);
      }
    }
  } catch (err) {
    console.error(err);
    document.getElementById("recipe-name").textContent = "Erreur lors du chargement de la recette.";
  }
});
