import { Recipe, UserPreferences, RecommendationContext } from '../types';

export interface RecommendationScore {
  recipe: Recipe;
  score: number;
  reasons: string[];
}

export function getAIRecommendations(
  recipes: Recipe[],
  context: RecommendationContext,
  count: number = 5
): RecommendationScore[] {
  const scoredRecipes = recipes.map(recipe => ({
    recipe,
    score: calculateRecommendationScore(recipe, context),
    reasons: getRecommendationReasons(recipe, context)
  }));

  return scoredRecipes
    .sort((a, b) => b.score - a.score)
    .slice(0, count);
}

function calculateRecommendationScore(recipe: Recipe, context: RecommendationContext): number {
  let score = 0;
  const { preferences, mealType, recentMeals, season } = context;

  // Base score
  score += 50;

  // Meal type match
  if (recipe.category === mealType) {
    score += 20;
  }

  // Dietary restrictions compliance
  const hasRestrictedIngredients = recipe.ingredients.some(ingredient =>
    preferences.dietaryRestrictions.some(restriction =>
      violatesDietaryRestriction(ingredient.name, restriction)
    )
  );
  
  if (hasRestrictedIngredients) {
    score -= 50; // Heavy penalty for dietary violations
  } else {
    score += 10; // Bonus for compliance
  }

  // Allergy check
  const hasAllergens = recipe.ingredients.some(ingredient =>
    preferences.allergies.some(allergy =>
      ingredient.name.toLowerCase().includes(allergy.toLowerCase())
    )
  );
  
  if (hasAllergens) {
    score -= 100; // Very heavy penalty for allergens
  }

  // Cooking time preference
  const totalTime = recipe.prepTime + recipe.cookTime;
  const timeScore = getTimePreferenceScore(totalTime, preferences.cookingTime);
  score += timeScore;

  // Skill level match
  const skillScore = getSkillLevelScore(recipe, preferences.skillLevel);
  score += skillScore;

  // Serving size consideration
  const servingDiff = Math.abs(recipe.servings - preferences.servingSize);
  score -= servingDiff * 2;

  // Variety bonus (avoid recent meals)
  const wasRecentlyCooked = recentMeals.some(meal => meal.id === recipe.id);
  if (wasRecentlyCooked) {
    score -= 15;
  }

  // Seasonal ingredients bonus
  const seasonalScore = getSeasonalScore(recipe, season);
  score += seasonalScore;

  // Nutrition balance
  if (recipe.nutrition) {
    const nutritionScore = getNutritionScore(recipe.nutrition, mealType);
    score += nutritionScore;
  }

  return Math.max(0, score);
}

function getRecommendationReasons(recipe: Recipe, context: RecommendationContext): string[] {
  const reasons: string[] = [];
  const { preferences, mealType, recentMeals, season } = context;

  // Meal type match
  if (recipe.category === mealType) {
    reasons.push(`Perfect for ${mealType}`);
  }

  // Dietary compliance
  const hasRestrictedIngredients = recipe.ingredients.some(ingredient =>
    preferences.dietaryRestrictions.some(restriction =>
      violatesDietaryRestriction(ingredient.name, restriction)
    )
  );
  
  if (!hasRestrictedIngredients && preferences.dietaryRestrictions.length > 0) {
    reasons.push(`Fits your ${preferences.dietaryRestrictions.join(', ')} diet`);
  }

  // Cooking time
  const totalTime = recipe.prepTime + recipe.cookTime;
  if (preferences.cookingTime === 'quick' && totalTime <= 30) {
    reasons.push('Quick to prepare');
  } else if (preferences.cookingTime === 'medium' && totalTime <= 60) {
    reasons.push('Moderate cooking time');
  }

  // Skill level
  const complexity = getRecipeComplexity(recipe);
  if (complexity <= getSkillLevelNumber(preferences.skillLevel)) {
    reasons.push(`Matches your ${preferences.skillLevel} skill level`);
  }

  // Seasonal
  if (hasSeasonalIngredients(recipe, season)) {
    reasons.push(`Great for ${season} season`);
  }

  // Nutrition
  if (recipe.nutrition) {
    if (mealType === 'breakfast' && recipe.nutrition.protein >= 15) {
      reasons.push('High protein breakfast');
    } else if (mealType === 'dinner' && recipe.nutrition.calories >= 400) {
      reasons.push('Satisfying dinner option');
    }
  }

  // Variety
  const wasRecentlyCooked = recentMeals.some(meal => meal.id === recipe.id);
  if (!wasRecentlyCooked) {
    reasons.push('Something new to try');
  }

  return reasons.slice(0, 3); // Limit to top 3 reasons
}

function violatesDietaryRestriction(ingredient: string, restriction: string): boolean {
  const ingredientLower = ingredient.toLowerCase();
  const restrictionLower = restriction.toLowerCase();

  switch (restrictionLower) {
    case 'vegetarian':
      return ['chicken', 'beef', 'pork', 'fish', 'salmon', 'turkey', 'bacon', 'ham', 'sausage']
        .some(meat => ingredientLower.includes(meat));
    
    case 'vegan':
      return ['chicken', 'beef', 'pork', 'fish', 'salmon', 'turkey', 'bacon', 'ham', 'sausage',
              'milk', 'cheese', 'butter', 'cream', 'yogurt', 'egg', 'honey']
        .some(animal => ingredientLower.includes(animal));
    
    case 'gluten-free':
      return ['wheat', 'flour', 'bread', 'pasta', 'barley', 'rye', 'oats']
        .some(gluten => ingredientLower.includes(gluten));
    
    case 'dairy-free':
      return ['milk', 'cheese', 'butter', 'cream', 'yogurt']
        .some(dairy => ingredientLower.includes(dairy));
    
    case 'keto':
      return ['rice', 'pasta', 'bread', 'potato', 'sugar', 'flour']
        .some(carb => ingredientLower.includes(carb));
    
    case 'paleo':
      return ['rice', 'pasta', 'bread', 'beans', 'lentils', 'milk', 'cheese', 'sugar']
        .some(nonPaleo => ingredientLower.includes(nonPaleo));
    
    default:
      return false;
  }
}

function getTimePreferenceScore(totalTime: number, preference: string): number {
  switch (preference) {
    case 'quick':
      if (totalTime <= 30) return 15;
      if (totalTime <= 45) return 5;
      return -10;
    
    case 'medium':
      if (totalTime >= 30 && totalTime <= 60) return 15;
      if (totalTime <= 30 || totalTime <= 90) return 5;
      return -5;
    
    case 'long':
      if (totalTime >= 60) return 15;
      if (totalTime >= 45) return 5;
      return -5;
    
    default:
      return 0;
  }
}
//skill matching
function getSkillLevelScore(recipe: Recipe, skillLevel: string): number {
  const complexity = getRecipeComplexity(recipe);
  const userLevel = getSkillLevelNumber(skillLevel);
  
  if (complexity <= userLevel) {
    return 10; // Recipe is appropriate for skill level
  } else if (complexity === userLevel + 1) {
    return 5; // Slightly challenging, good for growth
  } else {
    return -15; // Too difficult
  }
}

function getRecipeComplexity(recipe: Recipe): number {
  let complexity = 1;
  
  // More ingredients = more complex
  if (recipe.ingredients.length > 10) complexity++;
  if (recipe.ingredients.length > 15) complexity++;
  
  // More steps = more complex
  if (recipe.instructions.length > 5) complexity++;
  if (recipe.instructions.length > 8) complexity++;
  
  // Longer cooking time = more complex
  const totalTime = recipe.prepTime + recipe.cookTime;
  if (totalTime > 60) complexity++;
  if (totalTime > 120) complexity++;
  
  return Math.min(complexity, 3); // Cap at 3 (advanced)
}

function getSkillLevelNumber(skillLevel: string): number {
  switch (skillLevel) {
    case 'beginner': return 1;
    case 'intermediate': return 2;
    case 'advanced': return 3;
    default: return 2;
  }
}

function getSeasonalScore(recipe: Recipe, season: string): number {
  const seasonalIngredients = getSeasonalIngredients(season);
  const hasSeasonalIngredients = recipe.ingredients.some(ingredient =>
    seasonalIngredients.some(seasonal =>
      ingredient.name.toLowerCase().includes(seasonal.toLowerCase())
    )
  );
  
  return hasSeasonalIngredients ? 10 : 0;
}

function hasSeasonalIngredients(recipe: Recipe, season: string): boolean {
  const seasonalIngredients = getSeasonalIngredients(season);
  return recipe.ingredients.some(ingredient =>
    seasonalIngredients.some(seasonal =>
      ingredient.name.toLowerCase().includes(seasonal.toLowerCase())
    )
  );
}

function getSeasonalIngredients(season: string): string[] {
  switch (season) {
    case 'spring':
      return ['asparagus', 'peas', 'artichoke', 'spinach', 'lettuce', 'radish'];
    case 'summer':
      return ['tomato', 'cucumber', 'zucchini', 'corn', 'berries', 'peach'];
    case 'fall':
      return ['pumpkin', 'squash', 'apple', 'sweet potato', 'brussels sprouts'];
    case 'winter':
      return ['root vegetables', 'cabbage', 'citrus', 'pomegranate', 'kale'];
    default:
      return [];
  }
}

function getNutritionScore(nutrition: any, mealType: string): number {
  let score = 0;
  
  switch (mealType) {
    case 'breakfast':
      // Prefer higher protein for breakfast
      if (nutrition.protein >= 15) score += 5;
      if (nutrition.protein >= 20) score += 5;
      break;
    
    case 'lunch':
      // Balanced nutrition for lunch
      if (nutrition.calories >= 300 && nutrition.calories <= 600) score += 5;
      if (nutrition.protein >= 20) score += 3;
      break;
    
    case 'dinner':
      // Heartier meals for dinner
      if (nutrition.calories >= 400) score += 5;
      if (nutrition.protein >= 25) score += 5;
      break;
    
    case 'snack':
      // Lower calorie for snacks
      if (nutrition.calories <= 200) score += 5;
      break;
  }
  
  return score;
}