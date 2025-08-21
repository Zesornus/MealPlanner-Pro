import React from 'react';
import { Recipe } from '../types'; //import recipe types
import { Clock, Users, Star, Edit, Trash2 } from 'lucide-react';

//props for recipecard
interface RecipeCardProps {
  recipe: Recipe;     //Recipe to display 
  onEdit?: (recipe: Recipe) => void;  //callback when editing a recipe
  onDelete?: (recipeId: string) => void; //callback when deleting a recipe 
  onSelect?: (recipe: Recipe) => void;   // callback when selecting eg to add to meal plan
  showActions?: boolean;   //whether to show edit or delete buttons
}

//main recipe card component
export function RecipeCard({ recipe, onEdit, onDelete, onSelect, showActions = true }: RecipeCardProps) {
  const totalTime = recipe.prepTime + recipe.cookTime;

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100/50 overflow-hidden hover:scale-105 transition-all group">
      {recipe.image && (
        <div className="w-full h-48 overflow-hidden">
          <img 
            src={recipe.image} 
            alt={recipe.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
      )}
      
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="font-semibold text-gray-900 text-lg">{recipe.name}</h3>
          <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full capitalize">
            {recipe.category}
          </span>
        </div>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{recipe.description}</p>
        
        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
          <div className="flex items-center space-x-1">
            <Clock className="h-4 w-4" />
            <span>{totalTime} min</span>
          </div>
          <div className="flex items-center space-x-1">
            <Users className="h-4 w-4" />
            <span>{recipe.servings} servings</span>
          </div>
          {recipe.nutrition && (
            <div className="font-medium text-green-600">
              {recipe.nutrition.calories} cal
            </div>
          )}
        </div>

        {recipe.nutrition && (
          <div className="grid grid-cols-3 gap-2 mb-4 text-xs">
            <div className="text-center p-2 bg-gray-50 rounded-lg">
              <div className="font-medium text-gray-900">{recipe.nutrition.protein}g</div>
              <div className="text-gray-500">Protein</div>
            </div>
            <div className="text-center p-2 bg-gray-50 rounded-lg">
              <div className="font-medium text-gray-900">{recipe.nutrition.carbs}g</div>
              <div className="text-gray-500">Carbs</div>
            </div>
            <div className="text-center p-2 bg-gray-50 rounded-lg">
              <div className="font-medium text-gray-900">{recipe.nutrition.fat}g</div>
              <div className="text-gray-500">Fat</div>
            </div>
          </div>
        )}

        {showActions && (
          <div className="flex items-center space-x-2">
            {onSelect && (
              <button
                onClick={() => onSelect(recipe)}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg hover:from-blue-600 hover:to-indigo-700 transition-all font-medium"
              >
                Select Recipe
              </button>
            )}
            {onEdit && (
              <button
                onClick={() => onEdit(recipe)}
                className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              >
                <Edit className="h-4 w-4" />
              </button>
            )}
            {onDelete && (
              <button
                onClick={() => onDelete(recipe.id)}
                className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}