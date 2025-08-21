import React, { useState } from 'react'; //local storage hook for persisting data
import { useLocalStorage } from './hooks/useLocalStorage';
import { Recipe, MealPlan, UserPreferences, UserProfile } from './types';
import { sampleRecipes } from './data/sampleRecipes';
import { LoginForm } from './components/Auth/LoginForm';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { MealPlanner } from './components/MealPlanner';
import { RecipeLibrary } from './components/RecipeLibrary';
import { GroceryList } from './components/GroceryList';
import { UserProfile as UserProfileComponent } from './components/UserProfile';
import { HelpChatbot } from './components/HelpChatbot';
import app from './firebase/firebase';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false); //User login state
  const [isLoginMode, setIsLoginMode] = useState(true);    // toggle login register form
  const [currentView, setCurrentView] = useState('dashboard');  // which main page is shown
  const [recipes, setRecipes] = useLocalStorage<Recipe[]>('recipes', sampleRecipes);
  const [mealPlans, setMealPlans] = useLocalStorage<MealPlan[]>('mealPlans', []);
  const [userPreferences, setUserPreferences] = useLocalStorage<UserPreferences>('userPreferences', {
    dietaryRestrictions: [],
    allergies: [],
    cuisinePreferences: ['Italian', 'American'],
    cookingTime: 'medium',
    skillLevel: 'intermediate',
    servingSize: 4,
  });
  const [userProfile, setUserProfile] = useLocalStorage<UserProfile>('userProfile', {
    id: 'user-1',
    name: 'Demo User',
    email: 'demo@example.com',
    joinDate: new Date().toISOString(),
    totalRecipes: recipes.length,
    totalMealsPlanned: mealPlans.length,
    favoriteRecipes: [],
    cookingStreak: 0,
    achievements: ['First Recipe Added', 'Meal Planner']
  });
  const [showChatbot, setShowChatbot] = useState(false);

  const handleLogin = () => setIsAuthenticated(true);
  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentView('dashboard');
  };

  const handleRecipeAdd = (recipeData: Omit<Recipe, 'id'>) => {
    const newRecipe: Recipe = {
      ...recipeData,
      id: Date.now().toString()
    };
    setRecipes([...recipes, newRecipe]);
    setUserProfile({ ...userProfile, totalRecipes: userProfile.totalRecipes + 1 });
  };

  const handleRecipeEdit = (updatedRecipe: Recipe) => {
    setRecipes(recipes.map(recipe => 
      recipe.id === updatedRecipe.id ? updatedRecipe : recipe
    ));
    
    // Update meal plans if the edited recipe is currently planned
    const updatedMealPlans = mealPlans.map(plan => {
      const updatedMeals = { ...plan.meals };
      Object.keys(updatedMeals).forEach(mealType => {
        const meal = updatedMeals[mealType as keyof typeof updatedMeals];
        if (meal && meal.id === updatedRecipe.id) {
          updatedMeals[mealType as keyof typeof updatedMeals] = updatedRecipe;
        }
      });
      return { ...plan, meals: updatedMeals };
    });
    setMealPlans(updatedMealPlans);
  };

  const handleRecipeDelete = (recipeId: string) => {
    setRecipes(recipes.filter(recipe => recipe.id !== recipeId));
    
    // Remove deleted recipe from meal plans
    const updatedMealPlans = mealPlans.map(plan => {
      const updatedMeals = { ...plan.meals };
      Object.keys(updatedMeals).forEach(mealType => {
        const meal = updatedMeals[mealType as keyof typeof updatedMeals];
        if (meal && meal.id === recipeId) {
          delete updatedMeals[mealType as keyof typeof updatedMeals];
        }
      });
      return { ...plan, meals: updatedMeals };
    });
    setMealPlans(updatedMealPlans);
    
    setUserProfile({ ...userProfile, totalRecipes: Math.max(0, userProfile.totalRecipes - 1) }); //update profile stats
  };

  if (!isAuthenticated) {
    return (
      <LoginForm
        onLogin={handleLogin}
        onToggleMode={() => setIsLoginMode(!isLoginMode)}
        isLogin={isLoginMode}
      />
    );
  }

  const renderView = () => {
    switch (currentView) {
      case 'recipes':
        return (
          <RecipeLibrary
            recipes={recipes}
            onRecipeAdd={handleRecipeAdd}
            onRecipeEdit={handleRecipeEdit}
            onRecipeDelete={handleRecipeDelete}
          />
        );
      case 'grocery':
        return (
          <GroceryList
            mealPlans={mealPlans}
            recipes={recipes}
          />
        );
      case 'profile':
        return (
          <UserProfileComponent
            profile={userProfile}
            preferences={userPreferences}
            onProfileUpdate={setUserProfile}
            onPreferencesUpdate={setUserPreferences}
          />
        );
      case 'planner':
        return (
          <MealPlanner
            recipes={recipes}
            mealPlans={mealPlans}
            onMealPlansChange={setMealPlans}
            userPreferences={userPreferences}
          />
        );
      default:
        return (
          <Dashboard 
            mealPlans={mealPlans} 
            onNavigateToView={setCurrentView}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 relative overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-blue-200 to-transparent rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute top-1/3 right-0 w-80 h-80 bg-gradient-to-bl from-indigo-200 to-transparent rounded-full blur-3xl transform translate-x-1/2"></div>
        <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-gradient-to-tr from-purple-200 to-transparent rounded-full blur-3xl transform translate-y-1/2"></div>
      </div>
      
      <Header currentView={currentView} onViewChange={setCurrentView} onLogout={handleLogout} />
      
      <main className="max-w-7xl mx-auto px-6 py-8 relative z-10">
        {renderView()}
      </main>
      
      <HelpChatbot 
        isOpen={showChatbot} 
        onToggle={() => setShowChatbot(!showChatbot)} 
      />
    </div>
  );
}

export default App;