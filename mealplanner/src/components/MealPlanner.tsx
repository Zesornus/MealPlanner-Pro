import React, { useState } from 'react';  
import { Recipe, MealPlan, UserPreferences } from '../types'; //imports data types
import { RecipeLibrary } from './RecipeLibrary'; //imports recipe library
import { ChevronLeft, ChevronRight, Plus, Sparkles } from 'lucide-react'; //imports icones

interface MealPlannerProps {  
  recipes: Recipes[];        //List of all recipes available 
  mealPlans: MealPlan[];    //list of meal plans by date
  onMealPlansChange: (mealPlans: MealPlan[]) => void;   //callback to update plans 
  userPreferences: UserPreferences;   //preferences like dietary needs
}


//Main component
export function MealPlanner({ recipes, mealPlans, onMealPlansChange }: MealPlannerProps) { 
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]); //track which date is selected default = today
  const [showRecipeSelector, setShowRecipeSelector] = useState(false);  //whether recipe selector modal is open
  const [selectedMealType, setSelectedMealType] = useState<string>(''); //meal type is being edited breakfast/lunch/dinner
  
  //find todays plans
  const todaysPlan = mealPlans.find(plan => plan.date === selectedDate);
  //Defines the 4 daily food slots
  const mealSlots = [
    { type: 'breakfast' as const, label: 'Breakfast', time: '8:00 AM', recipe: todaysPlan?.meals.breakfast, emoji: '🌅' },
    { type: 'lunch' as const, label: 'Lunch', time: '12:30 PM', recipe: todaysPlan?.meals.lunch, emoji: '☀️' },
    { type: 'dinner' as const, label: 'Dinner', time: '7:00 PM', recipe: todaysPlan?.meals.dinner, emoji: '🌙' },
    { type: 'snack' as const, label: 'Snack', time: '3:00 PM', recipe: todaysPlan?.meals.snack, emoji: '🍎' }
  ];

  //navigate to previous or next dat
  const navigateDay = (direction: 'prev' | 'next') => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + (direction === 'next' ? 1 : -1));
    setSelectedDate(newDate.toISOString().split('T')[0]);
  };

  //Add a random recipe to a meal slot 
  const addRandomMeal = (mealType: string) => {
    const availableRecipes = recipes.filter(r => r.category === mealType);
    if (availableRecipes.length === 0) return;
    
    const randomRecipe = availableRecipes[Math.floor(Math.random() * availableRecipes.length)];
    
    const existingPlan = mealPlans.find(plan => plan.date === selectedDate);
    if (existingPlan) {
      const updatedPlans = mealPlans.map(plan =>    //update existing plan
        plan.date === selectedDate
          ? { ...plan, meals: { ...plan.meals, [mealType]: randomRecipe } }
          : plan
      );
      onMealPlansChange(updatedPlans);
    } else {
      const newPlan: MealPlan = {    //creates new plan
        id: Date.now().toString(),
        date: selectedDate,
        meals: { [mealType]: randomRecipe },
      };
      onMealPlansChange([...mealPlans, newPlan]);
    }
  };

  // open recipe selctor modal
  const openRecipeSelector = (mealType: string) => {
    setSelectedMealType(mealType);
    setShowRecipeSelector(true);
  };

  //Select a specific recipe from recipe library modal
  const handleRecipeSelect = (recipe: Recipe) => {
    const existingPlan = mealPlans.find(plan => plan.date === selectedDate);
    if (existingPlan) {
      const updatedPlans = mealPlans.map(plan =>
        plan.date === selectedDate
          ? { ...plan, meals: { ...plan.meals, [selectedMealType]: recipe } }
          : plan
      );
      onMealPlansChange(updatedPlans);
    } else {
      const newPlan: MealPlan = {
        id: Date.now().toString(),
        date: selectedDate,
        meals: { [selectedMealType]: recipe },
      };
      onMealPlansChange([...mealPlans, newPlan]);
    }
    setShowRecipeSelector(false);
  };

  // removes a meal from the slot
  const removeMeal = (mealType: string) => {
    const existingPlan = mealPlans.find(plan => plan.date === selectedDate);
    if (existingPlan) {
      const updatedMeals = { ...existingPlan.meals };
      delete updatedMeals[mealType as keyof typeof updatedMeals];
      
      const updatedPlans = mealPlans.map(plan =>
        plan.date === selectedDate
          ? { ...plan, meals: updatedMeals }
          : plan
      );
      onMealPlansChange(updatedPlans);
    }
  };

  return (
    <>
      <div className="space-y-8">
      <div className="text-center">
        <div className="flex items-center justify-center space-x-4 mb-6">
          <button onClick={() => navigateDay('prev')} className="p-3 rounded-full hover:bg-gray-100 transition-colors">
            <ChevronLeft className="h-6 w-6 text-gray-600" />
          </button>
          
          <div className="text-center">
            <h2 className="text-2xl font-semibold text-gray-900">
              {new Date(selectedDate).toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </h2>
          </div>
          
          <button onClick={() => navigateDay('next')} className="p-3 rounded-full hover:bg-gray-100 transition-colors">
            <ChevronRight className="h-6 w-6 text-gray-600" />
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {mealSlots.map((slot) => (
            <div key={slot.type} className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100/50 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{slot.emoji}</span>
                  <div>
                    <h3 className="font-semibold text-gray-900">{slot.label}</h3>
                    <p className="text-sm text-gray-500">{slot.time}</p>
                  </div>
                </div>
              </div>

              {slot.recipe ? (
                <div className="space-y-4">
                  {slot.recipe.image && (
                    <div className="w-full h-32 rounded-xl overflow-hidden">
                      <img 
                        src={slot.recipe.image} 
                        alt={slot.recipe.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">{slot.recipe.name}</h4>
                    <p className="text-sm text-gray-600 mb-3">{slot.recipe.description}</p>
                    
                    <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                      <span>⏱️ {slot.recipe.prepTime + slot.recipe.cookTime} min</span>
                      {slot.recipe.nutrition && (
                        <span className="font-medium text-blue-600">{slot.recipe.nutrition.calories} cal</span>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={() => addRandomMeal(slot.type)}
                    className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium mb-2"
                  >
                    Random Recipe
                  </button>
                  
                  <button
                    onClick={() => openRecipeSelector(slot.type)}
                    className="w-full px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors text-sm font-medium mb-2"
                  >
                    Browse Recipes
                  </button>
                  
                  <button
                    onClick={() => removeMeal(slot.type)}
                    className="w-full px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm font-medium"
                  >
                    Remove Meal
                  </button>
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="text-gray-400 mb-4">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <span className="text-2xl">🍽️</span>
                    </div>
                    <p className="text-gray-500 mb-4">No meal planned</p>
                  </div>
                  
                  <button
                    onClick={() => addRandomMeal(slot.type)}
                    className="flex items-center justify-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg hover:from-blue-600 hover:to-indigo-700 transition-all font-medium mx-auto"
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>Add Random Recipe</span>
                  </button>
                  
                  <button
                    onClick={() => openRecipeSelector(slot.type)}
                    className="flex items-center justify-center space-x-2 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all font-medium mx-auto mt-2"
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>Browse Recipes</span>
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      </div>

      {/* Recipe Selector Modal */}
      {showRecipeSelector && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">
                  Select Recipe for {selectedMealType.charAt(0).toUpperCase() + selectedMealType.slice(1)}
                </h2>
                <button
                  onClick={() => setShowRecipeSelector(false)}
                  className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors"
                >
                  ✕
                </button>
              </div>
            </div>
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
              <RecipeLibrary
                recipes={recipes.filter(recipe => recipe.category === selectedMealType)}
                onRecipeAdd={() => {}}
                onRecipeEdit={() => {}}
                onRecipeDelete={() => {}}
                onRecipeSelect={handleRecipeSelect}
                showSelectMode={true}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}