const MOCK_RECIPES = [
  {
    id: 1,
    title: "Quick Stir Fry with Veggies and Protein",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80",
    usedIngredientCount: 2,
    missedIngredientCount: 3,
    likes: 120,
    sourceUrl: "https://www.delish.com/cooking/recipe-ideas/a26089643/easy-chicken-stir-fry-recipe/",
    ingredients: [
      "2 cups mixed vegetables (broccoli, bell peppers, carrots)",
      "1 lb chicken breast, sliced",
      "2 tbsp soy sauce",
      "1 tbsp sesame oil",
      "1 tsp ginger, minced"
    ]
  },
  {
    id: 2,
    title: "Everything-in-the-Fridge Omelette",
    image: "https://images.unsplash.com/photo-1510693206972-df098062cb71?auto=format&fit=crop&w=800&q=80",
    usedIngredientCount: 3,
    missedIngredientCount: 1,
    likes: 85,
    sourceUrl: "https://www.foodnetwork.com/recipes/alton-brown/omelet-recipe-1914222",
    ingredients: [
      "3 large eggs",
      "1/4 cup shredded cheese",
      "1/2 cup leftover roasted vegetables",
      "1 tbsp butter"
    ]
  },
  {
    id: 3,
    title: "Creamy Leftover Pasta Bake",
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=800&q=80",
    usedIngredientCount: 2,
    missedIngredientCount: 4,
    likes: 210,
    sourceUrl: "https://www.bonappetit.com/recipe/baked-pasta-with-cheese-and-spinach",
    ingredients: [
      "8 oz pasta",
      "1 cup heavy cream",
      "1/2 cup parmesan cheese",
      "1 cup leftover cooked meat",
      "1/2 tsp garlic powder",
      "Salt and pepper to taste"
    ]
  }
];

export const fetchRecipesByIngredients = async (items) => {
  if (!items || items.length === 0) return [];

  // 1. Get top 3 closest to expiring ingredients
  const sortedItems = [...items].sort((a, b) => new Date(a.expiryDate) - new Date(b.expiryDate));
  const top3Items = sortedItems.slice(0, 3);
  const ingredientNames = top3Items.map(item => item.name).join(',+');

  const apiKey = import.meta.env.VITE_SPOONACULAR_API_KEY;

  // 2. Fallback if API key is missing
  if (!apiKey) {
    console.warn("Spoonacular API Key missing. Falling back to mock recipes.");
    return MOCK_RECIPES;
  }

  try {
    const response = await fetch(
      `https://api.spoonacular.com/recipes/findByIngredients?ingredients=${ingredientNames}&number=3&ranking=1&apiKey=${apiKey}`
    );

    if (!response.ok) {
      throw new Error(`Spoonacular API Error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    
    // If the API returns an empty array, we can still show our mock for presentation purposes
    if (data.length === 0) {
        console.warn("Spoonacular API returned no results. Falling back to mock recipes.");
        return MOCK_RECIPES;
    }

    // Map findByIngredients results
    return data.map(recipe => {
      // Combine used and missed ingredients to form a full list for the RecipeDetails page
      const allIngredients = [];
      if (recipe.usedIngredients) {
        recipe.usedIngredients.forEach(ing => allIngredients.push(ing.original));
      }
      if (recipe.missedIngredients) {
        recipe.missedIngredients.forEach(ing => allIngredients.push(ing.original));
      }

      return {
        id: recipe.id,
        title: recipe.title,
        image: recipe.image,
        usedIngredientCount: recipe.usedIngredientCount || 0,
        missedIngredientCount: recipe.missedIngredientCount || 0,
        likes: recipe.likes || 0,
        ingredients: allIngredients
      };
    });
  } catch (error) {
    // 3. Fallback if API fails or limit is reached
    console.error("Failed to fetch recipes from Spoonacular, using fallback mock data:", error);
    return MOCK_RECIPES;
  }
};

export const fetchRecipeInstructions = async (recipeId) => {
  // Return hardcoded mock instructions for our fallback recipes
  if (recipeId === 1) {
    return [{
      steps: [
        { number: 1, step: "Slice the chicken breast into thin strips." },
        { number: 2, step: "Heat sesame oil in a large skillet or wok over medium-high heat." },
        { number: 3, step: "Add minced ginger and chicken, cooking until browned." },
        { number: 4, step: "Toss in the mixed vegetables and stir-fry for 5-7 minutes." },
        { number: 5, step: "Stir in soy sauce, cook for 1 more minute, and serve hot." }
      ]
    }];
  }
  if (recipeId === 2) {
    return [{
      steps: [
        { number: 1, step: "Crack the eggs into a bowl and whisk vigorously until slightly frothy." },
        { number: 2, step: "Melt butter in a non-stick pan over medium heat." },
        { number: 3, step: "Pour in the eggs and let them cook undisturbed for 1 minute." },
        { number: 4, step: "Add the shredded cheese and leftover vegetables to one side of the omelette." },
        { number: 5, step: "Carefully fold the other side over and slide onto a plate." }
      ]
    }];
  }
  if (recipeId === 3) {
    return [{
      steps: [
        { number: 1, step: "Preheat your oven to 375°F (190°C)." },
        { number: 2, step: "Boil the pasta in salted water until al dente, then drain." },
        { number: 3, step: "In a large bowl, mix the cooked pasta, heavy cream, parmesan, leftover meat, and garlic powder." },
        { number: 4, step: "Pour the mixture into a greased baking dish." },
        { number: 5, step: "Bake for 20-25 minutes until the top is golden and bubbly." }
      ]
    }];
  }

  const apiKey = import.meta.env.VITE_SPOONACULAR_API_KEY;
  if (!apiKey) return [];
  
  try {
    const response = await fetch(
      `https://api.spoonacular.com/recipes/${recipeId}/analyzedInstructions?apiKey=${apiKey}`
    );
    if (!response.ok) return [];
    
    const data = await response.json();
    return data;
  } catch (err) {
    console.error("Failed to fetch instructions:", err);
    return [];
  }
};
