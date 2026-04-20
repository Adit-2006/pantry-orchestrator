import React, { useState, useEffect } from 'react';
import { useParams, useLocation, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Loader2, ChefHat } from 'lucide-react';
import { fetchRecipeInstructions } from '../services/recipeService';

export default function RecipeDetails() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  
  // Try to get the recipe from the router state (passed from Recipes page)
  const [recipe, setRecipe] = useState(location.state?.recipe || null);
  const [instructions, setInstructions] = useState([]);
  const [loading, setLoading] = useState(true);

  // If someone navigates here directly without state, we would ideally fetch the recipe info
  // For this demo, if there's no recipe in state, we go back to the recipes page
  useEffect(() => {
    if (!recipe) {
      navigate('/recipes');
      return;
    }

    const loadInstructions = async () => {
      setLoading(true);
      
      const data = await fetchRecipeInstructions(recipe.id);
      
      if (data && data.length > 0 && data[0].steps) {
        setInstructions(data[0].steps);
      } else {
        setInstructions([]);
      }
      setLoading(false);
    };

    loadInstructions();
  }, [recipe, navigate]);

  if (!recipe) return null;

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link 
              to="/recipes" 
              className="p-2 -ml-2 rounded-full text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
              <ChefHat className="w-6 h-6 text-emerald-600" />
              Recipe Details
            </h1>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          {/* Hero Image */}
          <div className="relative h-64 sm:h-96 w-full">
            <img 
              src={recipe.image} 
              alt={recipe.title} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6">
              <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
                {recipe.title}
              </h2>
            </div>
          </div>

          <div className="p-6 sm:p-10">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-emerald-600 mb-4" />
                <p className="text-slate-500">Loading recipe instructions...</p>
              </div>
            ) : (
              <div className="space-y-12">
                {/* Ingredients Section */}
                {recipe.ingredients && recipe.ingredients.length > 0 && (
                  <section>
                    <h3 className="text-2xl font-bold text-slate-900 border-b pb-3 mb-6">Ingredients</h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {recipe.ingredients.map((ingredient, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-slate-700 bg-slate-50 p-3 rounded-lg border border-slate-100">
                          <div className="w-2 h-2 rounded-full bg-emerald-500 mt-2 flex-shrink-0"></div>
                          <span className="capitalize text-lg">{ingredient}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {/* Instructions Section */}
                {instructions.length > 0 ? (
                  <section>
                    <h3 className="text-2xl font-bold text-slate-900 border-b pb-3 mb-8">Step-by-Step Instructions</h3>
                    <div className="space-y-8">
                      {instructions.map((step, index) => (
                        <div key={index} className="flex gap-6">
                          <div className="flex-shrink-0 w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-lg shadow-sm">
                            {step.number}
                          </div>
                          <div className="pt-1.5">
                            <p className="text-slate-700 text-lg leading-relaxed">
                              {step.step.replace(/<[^>]*>?/gm, '')}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                ) : (
                  <div className="text-center py-12 bg-slate-50 rounded-xl border border-dashed border-slate-300">
                    <p className="text-lg text-slate-600 mb-6">
                      Detailed step-by-step instructions are not available directly in the app for this recipe.
                    </p>
                    <a 
                      href={recipe.sourceUrl || recipe.spoonacularSourceUrl || `https://spoonacular.com/recipes/${recipe.title.replace(/\s+/g, '-').toLowerCase()}-${recipe.id}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-lg font-medium rounded-xl text-white bg-emerald-600 hover:bg-emerald-700 shadow-sm transition-colors"
                    >
                      View Original Recipe Source <ExternalLink className="ml-2 w-5 h-5" />
                    </a>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
