import { Recipe, UserPreferences, RecommendationContext } from '../types';

export interface SimpleRecommendation {
  recipe: Recipe;
  score: number;
  reasons: string[];
}

/**
 * Simplified ML recommendation system with two algorithms:
 * 1. Content-Based Filtering (60% weight)
 * 2. Collaborative Filtering (40% weight)
 */
export class SimplifiedMLEngine {
  private readonly CONTENT_WEIGHT = 0.6;
  private readonly COLLABORATIVE_WEIGHT = 0.4;

  public getRecommendations(
    recipes: Recipe[],
    context: RecommendationContext,
    count: number = 5
  ): SimpleRecommendation[] {
    const contentScores = this.getContentBasedScores(recipes, context);
    const collaborativeScores = this.getCollaborativeScores(recipes, context);
    
    const finalRecommendations = recipes.map(recipe => {
      const contentScore = contentScores.get(recipe.id) || 0;
      const collaborativeScore = collaborativeScores.get(recipe.id) || 0;
      
      const finalScore = (contentScore * this.CONTENT_WEIGHT) + 
                        (collaborativeScore * this.COLLABORATIVE_WEIGHT);
      
      return {
        recipe,
        score: finalScore,
        reasons: this.generateReasons(recipe, context, contentScore, collaborativeScore)
      };
    });

    return finalRecommendations
      .sort((a, b) => b.score - a.score)
      .slice(0, count);
  }

  /**
   * Algorithm 1: Content-Based Filtering
   */
  private getContentBasedScores(recipes: Recipe[], context: RecommendationContext): Map<string, number> {
    const scores = new Map<string, number>();
    const { preferences, mealType, recentMeals } = context;

    recipes.forEach(recipe => {
      let score = 50; // Base score

      // Meal type match (25 points)
      if (recipe.category === mealType) score += 25;

      // Dietary restrictions compliance (30 points)
      if (this.checkDietaryCompliance(recipe, preferences)) {
        score += 30;
      } else {
        score -= 50;
      }

      // Allergy safety (Critical penalty)
      if (this.checkAllergens(recipe, preferences.allergies)) {
        score -= 100;
      }

      // Cooking time preference (15 points)
      score += this.getTimePreferenceScore(recipe, preferences.cookingTime);

      // Variety bonus - avoid recent meals (10 points)
      const wasRecentlyCooked = recentMeals.some(meal => meal.id === recipe.id);
      if (!wasRecentlyCooked) score += 10;

      scores.set(recipe.id, Math.max(0, score) / 100); // Normalize to 0-1
    });

    return scores;
  }

  /**
   * Algorithm 2: Collaborative Filtering (Simplified)
   */
  private getCollaborativeScores(recipes: Recipe[], context: RecommendationContext): Map<string, number> {
    const scores = new Map<string, number>();

    recipes.forEach(recipe => {
      let score = 20; // Base popularity

      // Simple recipes are more popular
      if (recipe.ingredients.length <= 8) score += 10;
      if (recipe.prepTime + recipe.cookTime <= 45) score += 10;

      // Community preference simulation
      if (recipe.category === context.mealType) score += 15;

      scores.set(recipe.id, score / 50); // Normalize to 0-1
    });

    return scores;
  }

  private checkDietaryCompliance(recipe: Recipe, preferences: UserPreferences): boolean {
    const ingredients = recipe.ingredients.map(ing => ing.name.toLowerCase());
    
    return preferences.dietaryRestrictions.every(restriction => {
      switch (restriction.toLowerCase()) {
        case 'vegetarian':
          return !ingredients.some(ing => 
            ['chicken', 'beef', 'pork', 'fish', 'salmon'].some(meat => ing.includes(meat))
          );
        case 'vegan':
          return !ingredients.some(ing => 
            ['chicken', 'beef', 'pork', 'fish', 'milk', 'cheese', 'butter', 'egg'].some(animal => ing.includes(animal))
          );
        case 'gluten-free':
          return !ingredients.some(ing => 
            ['wheat', 'flour', 'bread', 'pasta'].some(gluten => ing.includes(gluten))
          );
        default:
          return true;
      }
    });
  }

  private checkAllergens(recipe: Recipe, allergies: string[]): boolean {
    const ingredients = recipe.ingredients.map(ing => ing.name.toLowerCase());
    return allergies.some(allergy => 
      ingredients.some(ing => ing.includes(allergy.toLowerCase()))
    );
  }

  private getTimePreferenceScore(recipe: Recipe, preference: string): number {
    const totalTime = recipe.prepTime + recipe.cookTime;
    
    switch (preference) {
      case 'quick':
        return totalTime <= 30 ? 15 : totalTime <= 45 ? 5 : 0;
      case 'medium':
        return totalTime >= 30 && totalTime <= 60 ? 15 : 5;
      case 'long':
        return totalTime >= 60 ? 15 : 5;
      default:
        return 5;
    }
  }

  private generateReasons(
    recipe: Recipe, 
    context: RecommendationContext, 
    contentScore: number, 
    collaborativeScore: number
  ): string[] {
    const reasons: string[] = [];
    const { preferences, mealType } = context;

    if (recipe.category === mealType) {
      reasons.push(`Perfect for ${mealType}`);
    }

    if (this.checkDietaryCompliance(recipe, preferences) && preferences.dietaryRestrictions.length > 0) {
      reasons.push(`Matches your ${preferences.dietaryRestrictions.join(', ')} diet`);
    }

    const totalTime = recipe.prepTime + recipe.cookTime;
    if (preferences.cookingTime === 'quick' && totalTime <= 30) {
      reasons.push('Quick to prepare');
    }

    if (collaborativeScore > 0.7) {
      reasons.push('Popular choice');
    }

    return reasons.slice(0, 3);
  }
}