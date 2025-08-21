import React from 'react';
import { MealPlan } from '../types';     //Imports the MealPLan type the structure of it    
import { StatsGrid } from './Dashboard/StatsGrid';
import { TodaysMeals } from './Dashboard/TodaysMeals';
import { QuickActions } from './Dashboard/QuickActions';

//Defines the inputs of the dashboard component that is expected 
interface DashboardProps {
  mealPlans: MealPlan[];   // List of all of the meal plans
  onNavigateToView: (view: string) => void; //Function to switch between views and pages
}

//Main dashbroad component
export function Dashboard({ mealPlans, onNavigateToView }: DashboardProps) {
  const today = new Date().toISOString().split('T')[0];
  const todaysPlan = mealPlans.find(plan => plan.date === today);
  
  // Calculate nutrition summary from today's meals
  const nutritionSummary = {
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
    mealsPlanned: 0,
    totalMeals: 4
  };

  //If a plan exists for today update the nutrion summary 
  if (todaysPlan) {
    const meals = Object.values(todaysPlan.meals).filter(Boolean); //extract only the meals not empty 
    nutritionSummary.mealsPlanned = meals.length;
    
    //Add the values of nutrition values from each meal
    meals.forEach(meal => {
      if (meal?.nutrition) {
        nutritionSummary.calories += meal.nutrition.calories;
        nutritionSummary.protein += meal.nutrition.protein;
        nutritionSummary.carbs += meal.nutrition.carbs;
        nutritionSummary.fat += meal.nutrition.fat;
      }
    });
  }

  return (
    //The components UI manually added
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Good Morning! 👋</h1> 
        <p className="text-gray-600">Here's your meal planning overview</p>
      </div>

      <StatsGrid nutrition={nutritionSummary} />
      {/* todays meal selection shows the meals planned for today */}
      <TodaysMeals 
        todaysPlan={todaysPlan} 
        onNavigateToPlanner={() => onNavigateToView('planner')}
      />
      {/* quick action button navigation shortcuts*/}
      <QuickActions
        onNavigateToPlanner={() => onNavigateToView('planner')}
        onNavigateToRecipes={() => onNavigateToView('recipes')}
        onNavigateToGrocery={() => onNavigateToView('grocery')}
      />
    </div>
  );
}