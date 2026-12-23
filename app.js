const STORAGE_KEY = "meine-rezepte";

const categories = ["Alle", "Frühstück", "Mittagessen", "Abendessen", "Nachtisch", "Snack", "Vegetarisch"];

const starterRecipes = [
  {
    id: "starter-bolognese",
    title: "Bolognese",
    category: "Abendessen",
    time: 45,
    servings: 8,
    ingredients: ["1 kg Hackfleisch, Rind oder gemischt", "1 Liter passierte Tomaten", "3 EL Tomatenmark", "1 große Zwiebel", "1 Knoblauchzehe", "1 EL Zucker", "3 TL Brühenpulver", "2 EL Oregano", "1 Lorbeerblatt", "50 ml Milch", "Salz", "Frisch gemahlener Pfeffer", "Optional: 50 ml Rotwein", "Optional: etwa 750 g ungekochte Pasta"],
    instructions: ["Zwiebel und Knoblauch schälen und fein würfeln.", "Einen großen Topf oder eine hohe Pfanne erhitzen. Das Hackfleisch ohne Öl kräftig anbraten, bis es Farbe bekommt.", "Zwiebelwürfel zugeben und glasig werden lassen, dann den Knoblauch kurz mitanschwitzen.", "Tomatenmark und Zucker einrühren und kurz zerlaufen lassen.", "Wer mag, mit 50 ml Rotwein ablöschen und kurz einkochen lassen. Alternativ direkt die passierten Tomaten zugeben.", "Brühenpulver, Oregano und Lorbeerblatt einrühren. Die Soße bei niedriger Hitze etwa 30 Minuten sanft köcheln lassen und gelegentlich umrühren.", "Zum Schluss die Milch unterrühren und die Soße mit Salz und frisch gemahlenem Pfeffer abschmecken. Lorbeerblatt entfernen.", "Pasta nach Packungsangabe kochen. Für besonders cremige Bolognese die Pasta ein bis zwei Minuten vor al dente tropfnass direkt in die Soße geben und dort fertig garen."],
    tip: "Am besten schmeckt uns die Bolognese, wenn die Pasta ein bis zwei Minuten vor al dente tropfnass direkt in die Soße gegeben wird und dort fertig gart. Die Stärke der Nudeln macht die Soße besonders cremig. Für diese Menge passen etwa 750 g ungekochte Pasta sehr gut, wenn alles direkt miteinander vermengt wird. Dazu passt klassisch ein Rotwein, zum Beispiel ein Chianti Classico."
  },
  {
    id: "starter-after-eight",
    title: "After Eight Plätzchen",
    category: "Nachtisch",
    time: 150,
    servings: 1,
    ingredients: ["50 g Minz-Tafeln", "125 g Butter", "50 g Puderzucker", "1 Ei", "230 g Mehl", "20 g Kakao", "100 g Kuvertüre (weiß)", "1 Prise Salz"],
    instructions: ["Täfelchen würfeln und mit weicher Butter in Flöckchen, dem Puderzucker und Salz verkneten.", "Das Ei gut unterrühren, dann Mehl und Kakao zugeben und kurz kneten.", "Den Teig 2 Stunden in Folie gewickelt kalt stellen.", "Ausrollen und ausstechen.", "12 Minuten bei 150 °C backen.", "Mit weißer Kuvertüre verzieren."]
  },
  {
    id: "starter-puddingplaetzchen",
    title: "Puddingplätzchen",
    category: "Nachtisch",
    time: 90,
    servings: 1,
    ingredients: ["100 g weiche Butter", "40 g Puderzucker, plus etwas zum Bestreuen", "1 Päckchen Vanillezucker", "1 Päckchen Puddingpulver (Vanille oder Schoko)", "100 g Mehl"],
    instructions: ["Butter schaumig schlagen und 40 g Puderzucker sowie Vanillezucker unterrühren.", "Puddingpulver und Mehl unterkneten und den Teig 1 Stunde kalt stellen.", "Kleine Kugeln formen und mit einer Gabel eindrücken.", "Bei 180 °C Ober-/Unterhitze 10–12 Minuten backen.", "Abkühlen lassen und mit Puderzucker bestreuen."]
  },
  {
    id: "starter-pasta",
    title: "Pasta mit Tomaten",
    category: "Abendessen",
    time: 25,
    servings: 2,
    ingredients: ["250 g Pasta", "400 g Tomaten", "2 Knoblauchzehen", "Frisches Basilikum"],
    instructions: ["Pasta nach Packungsangabe kochen.", "Knoblauch anbraten, Tomaten zugeben und köcheln.", "Pasta unterheben und mit Basilikum servieren."]
  },
  {
    id: "starter-pancakes",
    title: "Saftige Pfannkuchen",
    category: "Frühstück",
    time: 20,
    servings: 4,
    ingredients: ["200 g Mehl", "300 ml Milch", "2 Eier", "1 Prise Salz"],
    instructions: ["Alle Zutaten zu einem glatten Teig verrühren.", "In einer Pfanne dünne Pfannkuchen goldbraun backen.", "Mit Obst oder Marmelade servieren."]
  },
  {
    id: "starter-salad",
    title: "Bunter Salat",
    category: "Mittagessen",
    time: 15,
    servings: 2,
    ingredients: ["1 Gurke", "2 Tomaten", "1 Paprika", "Olivenöl und Essig"],
    instructions: ["Gemüse waschen und in Stücke schneiden.", "Mit Öl, Essig, Salz und Pfeffer mischen.", "Direkt servieren."]
  },
  {
    id: "starter-oats",
    title: "Beeren-Overnight-Oats",
    category: "Frühstück",
    time: 10,
    servings: 1,
    ingredients: ["60 g Haferflocken", "150 ml Milch", "100 g Beeren", "1 Esslöffel Joghurt"],
    instructions: ["Haferflocken und Milch mischen.", "Mit Joghurt und Beeren bedecken.", "Über Nacht im Kühlschrank ziehen lassen."]
  }
];

const recipeDialog = document.querySelector("#recipeDialog");
const detailDialog = document.querySelector("#detailDialog");
const recipeForm = document.querySelector("#recipeForm");
const recipeGrid = document.querySelector("#recipeGrid");
const categoryList = document.querySelector("#categoryList");
const searchInput = document.querySelector("#searchInput");
const listTitle = document.querySelector("#listTitle");
const recipeCount = document.querySelector("#recipeCount");

let recipes = loadRecipes();
let activeCategory = "Alle";

function loadRecipes() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return [...starterRecipes];

  try {
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) return [...starterRecipes];

    const starterById = new Map(starterRecipes.map((recipe) => [recipe.id, recipe]));
    const savedIds = new Set(parsed.map((recipe) => recipe.id));
    const missingStarters = starterRecipes.filter((recipe) => !savedIds.has(recipe.id));
    return [...parsed.map((recipe) => starterById.get(recipe.id) || recipe), ...missingStarters];
  } catch {
    return [...starterRecipes];
  }
}

function saveRecipes() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(recipes));
}

function escapeHtml(value) {
  const element = document.createElement("div");
  element.textContent = value;
  return element.innerHTML;
}

function renderCategories() {
  categoryList.innerHTML = categories
    .map(
      (category) =>
        `<button class="category-button ${category === activeCategory ? "active" : ""}" type="button" data-category="${escapeHtml(category)}">${escapeHtml(category)}</button>`
    )
    .join("");
}

function visibleRecipes() {
  const query = searchInput.value.trim().toLowerCase();
  return recipes.filter((recipe) => {
    const matchesCategory = activeCategory === "Alle" || recipe.category === activeCategory;
    const searchable = [
      recipe.title,
      recipe.category,
      ...recipe.ingredients
    ].join(" ").toLowerCase();
    return matchesCategory && (!query || searchable.includes(query));
  });
}

function renderRecipes() {
  const visible = visibleRecipes();
  listTitle.textContent = activeCategory === "Alle" ? "Alle Rezepte" : activeCategory;
  recipeCount.textContent = `${visible.length} ${visible.length === 1 ? "Rezept" : "Rezepte"}`;

  if (visible.length === 0) {
    recipeGrid.innerHTML = '<div class="empty">Keine Rezepte gefunden. Versuche einen anderen Begriff oder füge ein Rezept hinzu.</div>';
    return;
  }

  recipeGrid.innerHTML = visible
    .map(
      (recipe) => `
        <article class="recipe-card">
          <button class="recipe-card-button" type="button" data-open="${escapeHtml(recipe.id)}">
            <div class="recipe-image">${escapeHtml(recipe.title)}</div>
            <div class="recipe-card-body">
              <h3>${escapeHtml(recipe.title)}</h3>
              <div class="recipe-card-meta">
                <span>${recipe.time} Min.</span>
                <span>${recipe.servings} Portionen</span>
              </div>
            </div>
          </button>
          ${recipe.id.startsWith("starter-") ? "" : `<button class="delete-button" type="button" data-delete="${escapeHtml(recipe.id)}">Löschen</button>`}
        </article>
      `
    )
    .join("");
}

function openRecipe(id) {
  const recipe = recipes.find((item) => item.id === id);
  if (!recipe) return;

  const ingredients = recipe.ingredients.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
  const instructions = recipe.instructions.map((item) => `<li>${escapeHtml(item)}</li>`).join("");

  document.querySelector("#recipeDetails").innerHTML = `
    <button class="icon-button details-close" type="button" aria-label="Schließen">×</button>
    <p class="eyebrow">${escapeHtml(recipe.category)}</p>
    <h2>${escapeHtml(recipe.title)}</h2>
    <div class="recipe-card-meta">
      <span>${recipe.time} Minuten</span>
      <span>${recipe.servings} Portionen</span>
    </div>
    <h3>Zutaten</h3>
    <ul>${ingredients}</ul>
    <h3>Zubereitung</h3>
    <ol>${instructions}</ol>
    ${recipe.tip ? `<h3>Tipp</h3><p>${escapeHtml(recipe.tip)}</p>` : ""}
  `;

  detailDialog.showModal();
  document.querySelector(".details-close").addEventListener("click", () => detailDialog.close());
}

document.querySelector("#addRecipeButton").addEventListener("click", () => recipeDialog.showModal());
document.querySelector("#closeDialogButton").addEventListener("click", () => recipeDialog.close());
document.querySelector("#homeButton").addEventListener("click", () => {
  activeCategory = "Alle";
  searchInput.value = "";
  renderCategories();
  renderRecipes();
});

categoryList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  renderCategories();
  renderRecipes();
});

searchInput.addEventListener("input", renderRecipes);

recipeGrid.addEventListener("click", (event) => {
  const openButton = event.target.closest("[data-open]");
  if (openButton) openRecipe(openButton.dataset.open);

  const deleteButton = event.target.closest("[data-delete]");
  if (deleteButton && confirm("Dieses Rezept löschen?")) {
    recipes = recipes.filter((recipe) => recipe.id !== deleteButton.dataset.delete);
    saveRecipes();
    renderRecipes();
  }
});

recipeForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(recipeForm);
  const ingredients = String(formData.get("ingredients"))
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
  const instructions = String(formData.get("instructions"))
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);

  recipes.unshift({
    id: `recipe-${Date.now()}`,
    title: String(formData.get("title")).trim(),
    category: String(formData.get("category")),
    time: Number(formData.get("time")),
    servings: Number(formData.get("servings")),
    ingredients,
    instructions
  });

  saveRecipes();
  recipeForm.reset();
  recipeDialog.close();
  activeCategory = "Alle";
  renderCategories();
  renderRecipes();
});

renderCategories();
renderRecipes();
