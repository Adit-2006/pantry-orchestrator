import React, { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { usePantry } from '../hooks/usePantry';
import { fetchRecipesByIngredients } from '../services/recipeService';
import { ArrowLeft, ChefHat, Heart, AlertCircle, BookOpen } from 'lucide-react';

export default function Recipes() {
  const { items, loading: pantryLoading } = usePantry();
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  // Identify top 3 expiring ingredients for display
  const topExpiring = useMemo(() => {
    return [...items]
      .sort((a, b) => new Date(a.expiryDate) - new Date(b.expiryDate))
      .slice(0, 3);
  }, [items]);

  useEffect(() => {
    const loadRecipes = async () => {
      if (items.length > 0) {
        setLoading(true);
        const data = await fetchRecipesByIngredients(items);
        setRecipes(data);
        setLoading(false);
      } else if (!pantryLoading) {
        setLoading(false);
      }
    };

    loadRecipes();
  }, [items, pantryLoading]);

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link 
              to="/" 
              className="p-2 -ml-2 rounded-full text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
              <ChefHat className="w-6 h-6 text-emerald-600" />
              Smart Recipe Matcher
            </h1>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        
        {/* Ingredients Context Panel */}
        <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-6 mb-8 flex flex-col md:flex-row gap-6 items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-emerald-900 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-emerald-600" />
              Saving your food from going to waste!
            </h2>
            <p className="text-emerald-700 mt-1">
              We found recipes based on the ingredients that are expiring the soonest in your pantry:
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {topExpiring.length > 0 ? (
              topExpiring.map(item => (
                <span key={item.id} className="px-3 py-1 bg-white border border-emerald-200 text-emerald-800 rounded-full text-sm font-medium shadow-sm capitalize">
                  {item.name}
                </span>
              ))
            ) : (
              <span className="px-3 py-1 bg-white text-slate-500 rounded-full text-sm">No items found</span>
            )}
          </div>
        </div>

        {/* Recipes Grid */}
        {loading || pantryLoading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mb-4"></div>
            <p className="text-slate-500">Curating the perfect recipes...</p>
          </div>
        ) : recipes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recipes.map(recipe => (
              <Link 
                key={recipe.id} 
                to={`/recipes/${recipe.id}`}
                state={{ recipe }}
                className="group text-left flex flex-col bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative h-48 w-full overflow-hidden">
                  <img 
                    src={recipe.image} 
                    alt={recipe.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full flex items-center gap-1.5 text-xs font-semibold text-slate-700 shadow-sm">
                    <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                    {recipe.likes || 'Popular'}
                  </div>
                </div>
                
                <div className="p-5 flex-1 flex flex-col w-full">
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-emerald-600 transition-colors line-clamp-2">
                    {recipe.title}
                  </h3>
                  
                  <div className="mt-auto flex flex-col gap-2">
                    <div className="flex items-center gap-2 text-sm">
                      <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                      <span className="text-emerald-700 font-medium">
                        {recipe.usedIngredientCount} ingredients from your pantry
                      </span>
                    </div>
                    {recipe.missedIngredientCount > 0 && (
                      <div className="flex items-center gap-2 text-sm">
                        <div className="w-2 h-2 rounded-full bg-rose-400"></div>
                        <span className="text-rose-600 font-medium">
                          Need {recipe.missedIngredientCount} more ingredients
                        </span>
                      </div>
                    )}
                    
                    <div className="mt-4 pt-4 border-t border-slate-100 flex items-center text-emerald-600 font-medium text-sm group-hover:text-emerald-700">
                      <BookOpen className="w-4 h-4 mr-2" />
                      View Recipe Details
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border border-slate-200 border-dashed">
            <ChefHat className="mx-auto h-12 w-12 text-slate-300 mb-4" />
            <h3 className="text-lg font-medium text-slate-900">No recipes found</h3>
            <p className="mt-1 text-slate-500">We couldn't find any recipes matching your current pantry items.</p>
          </div>
        )}

      </main>
    </div>
  );
}
