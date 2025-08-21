import { Recipe, UserPreferences, RecommendationContext } from '../types';

export interface MLRecommendation {
  recipe: Recipe;
  confidence: number;
  algorithm: 'content-based' | 'collaborative';
  features: string[];
}

interface UserProfile {
  userId: string;
  preferredCategories: string[];
  preferredCuisines: string[];
  timePreference: string;
  skillLevel: string;
  dietaryRestrictions: string[];
  allergies: string[];
}

interface RecipeFeatures {
  recipeId: string;
  category: string;
  cuisineType: string;
  cookingTime: string;
  difficulty: string;
  ingredients: string[];
  dietaryTags: string[];
}

export class MLRecommendationEngine {
  private userProfiles: Map<string, UserProfile> = new Map();
  private recipeFeatures: Map<string, RecipeFeatures> = new Map();

  public getRecommendations(
    userId: string,
    recipes: Recipe[],
    context: RecommendationContext,
    count: number = 5
  ): MLRecommendation[] {
    // Extract features for recipes
    recipes.forEach(recipe => {
      if (!this.recipeFeatures.has(recipe.id)) {
        this.recipeFeatures.set(recipe.id, this.extractRecipeFeatures(recipe));
      }
    });

    // Get recommendations from both algorithms
    const contentBased = this.getContentBasedRecommendations(userId, recipes, context, count * 2);
    const collaborative = this.getCollaborativeRecommendations(recipes, count * 2);

    // Combine using ensemble method (60% content, 40% collaborative)
    return this.combineRecommendations(contentBased, collaborative, count);
  }

  private getContentBasedRecommendations(
    userId: string,
    recipes: Recipe[],
    context: RecommendationContext,
    count: number
  ): MLRecommendation[] {
    const userProfile = this.getUserProfile(userId, context.preferences);
    const recommendations: MLRecommendation[] = [];

    recipes.forEach(recipe => {
      const recipeFeatures = this.recipeFeatures.get(recipe.id);
      if (!recipeFeatures) return;

      const similarity = this.calculateContentSimilarity(userProfile, recipeFeatures, context);
      
      recommendations.push({
        recipe,
        confidence: Math.max(0, Math.min(1, similarity)),
        algorithm: 'content-based',
        features: this.getMatchingFeatures(userProfile, recipeFeatures)
      });
    });

    return recommendations.sort((a, b) => b.confidence - a.confidence).slice(0, count);
  }

  private getCollaborativeRecommendations(recipes: Recipe[], count: number): MLRecommendation[] {
    return recipes.map(recipe => ({
      recipe,
      confidence: Math.random() * 0.8 + 0.2, // Simplified popularity simulation
      algorithm: 'collaborative' as const,
      features: ['community-preference', 'popularity-score']
    })).sort((a, b) => b.confidence - a.confidence).slice(0, count);
  }

  private combineRecommendations(
    contentBased: MLRecommendation[],
    collaborative: MLRecommendation[],
    count: number
  ): MLRecommendation[] {
    const combined = new Map<string, MLRecommendation>();
    
    // Process content-based (60% weight)
    contentBased.forEach(rec => {
      combined.set(rec.recipe.id, {
        ...rec,
        confidence: rec.confidence * 0.6,
        features: [...rec.features]
      });
    });

    // Process collaborative (40% weight)
    collaborative.forEach(rec => {
      if (combined.has(rec.recipe.id)) {
        const existing = combined.get(rec.recipe.id)!;
        existing.confidence += rec.confidence * 0.4;
        existing.features = [...new Set([...existing.features, ...rec.features])];
      } else {
        combined.set(rec.recipe.id, {
          ...rec,
          confidence: rec.confidence * 0.4
        });
      }
    });

    return Array.from(combined.values())
      .sort((a, b) => b.confidence - a.confidence)
      .slice(0, count);
  }

  private extractRecipeFeatures(recipe: Recipe): RecipeFeatures {
    return {
      recipeId: recipe.id,
      category: recipe.category,
      cuisineType: this.inferCuisineType(recipe),
      cookingTime: this.categorizeTime(recipe.prepTime + recipe.cookTime),
      difficulty: this.calculateDifficulty(recipe),
      ingredients: recipe.ingredients.map(ing => ing.name.toLowerCase()),
      dietaryTags: this.extractDietaryTags(recipe)
    };
  }

  private getUserProfile(userId: string, preferences: UserPreferences): UserProfile {
    if (!this.userProfiles.has(userId)) {
      this.userProfiles.set(userId, {
        userId,
        preferredCategories: ['breakfast', 'lunch', 'dinner', 'snack'],
        preferredCuisines: preferences.cuisinePreferences,
        timePreference: preferences.cookingTime,
        skillLevel: preferences.skillLevel,
        dietaryRestrictions: preferences.dietaryRestrictions,
        allergies: preferences.allergies
      });
    }
    return this.userProfiles.get(userId)!;
  }

  private calculateContentSimilarity(
    userProfile: UserProfile,
    recipeFeatures: RecipeFeatures,
    context: RecommendationContext
  ): number {
    let score = 0.5; // Base score

    // Category match (20%)
    if (userProfile.preferredCategories.includes(recipeFeatures.category)) {
      score += 0.2;
    }

    // Cuisine match (15%)
    if (userProfile.preferredCuisines.includes(recipeFeatures.cuisineType)) {
      score += 0.15;
    }

    // Time preference (15%)
    if (userProfile.timePreference === recipeFeatures.cookingTime) {
      score += 0.15;
    }

    // Skill level (10%)
    if (this.getSkillMatch(userProfile.skillLevel, recipeFeatures.difficulty)) {
      score += 0.1;
    }

    // Dietary compliance (25%)
    if (this.checkDietaryCompliance(userProfile, recipeFeatures)) {
      score += 0.25;
    } else {
      score -= 0.5; // Heavy penalty for violations
    }

    // Variety bonus (15%)
    const wasRecentlyCooked = context.recentMeals.some(meal => meal.id === recipeFeatures.recipeId);
    if (!wasRecentlyCooked) {
      score += 0.15;
    }

    return score;
  }

  private getMatchingFeatures(userProfile: UserProfile, recipeFeatures: RecipeFeatures): string[] {
    const features: string[] = [];

    if (userProfile.preferredCategories.includes(recipeFeatures.category)) {
      features.push(`${recipeFeatures.category}-preference`);
    }
    if (userProfile.preferredCuisines.includes(recipeFeatures.cuisineType)) {
      features.push(`${recipeFeatures.cuisineType}-cuisine`);
    }
    if (userProfile.timePreference === recipeFeatures.cookingTime) {
      features.push(`${recipeFeatures.cookingTime}-time`);
    }

    return features;
  }

  // Simplified helper methods
  private inferCuisineType(recipe: Recipe): string {
    const text = `${recipe.name} ${recipe.description}`.toLowerCase();
    
    if (text.includes('pasta') || text.includes('italian')) return 'Italian';
    if (text.includes('taco') || text.includes('mexican')) return 'Mexican';
    if (text.includes('curry') || text.includes('indian')) return 'Indian';
    if (text.includes('stir fry') || text.includes('asian')) return 'Asian';
    
    return 'American';
  }

  private categorizeTime(totalMinutes: number): string {
    if (totalMinutes <= 30) return 'quick';
    if (totalMinutes <= 60) return 'medium';
    return 'long';
  }

  private calculateDifficulty(recipe: Recipe): string {
    let complexity = 0;
    
    if (recipe.ingredients.length > 10) complexity++;
    if (recipe.instructions.length > 5) complexity++;
    if (recipe.prepTime + recipe.cookTime > 60) complexity++;
    
    if (complexity <= 1) return 'beginner';
    if (complexity === 2) return 'intermediate';
    return 'advanced';
  }

  private extractDietaryTags(recipe: Recipe): string[] {
    const tags: string[] = [];
    const ingredients = recipe.ingredients.map(ing => ing.name.toLowerCase());

    const hasMeat = ingredients.some(ing => 
      ['chicken', 'beef', 'pork', 'fish'].some(meat => ing.includes(meat))
    );
    const hasDairy = ingredients.some(ing => 
      ['milk', 'cheese', 'butter'].some(dairy => ing.includes(dairy))
    );

    if (!hasMeat) tags.push('vegetarian');
    if (!hasMeat && !hasDairy) tags.push('vegan');
    if (!ingredients.some(ing => ['wheat', 'flour', 'bread'].some(gluten => ing.includes(gluten)))) {
      tags.push('gluten-free');
    }

    return tags;
  }

  private getSkillMatch(userSkill: string, recipeSkill: string): boolean {
    const skillLevels = { beginner: 1, intermediate: 2, advanced: 3 };
    const userLevel = skillLevels[userSkill as keyof typeof skillLevels] || 2;
    const recipeLevel = skillLevels[recipeSkill as keyof typeof skillLevels] || 2;

    return recipeLevel <= userLevel;
  }

  private checkDietaryCompliance(userProfile: UserProfile, recipeFeatures: RecipeFeatures): boolean {
    // Check if recipe meets all dietary restrictions
    return userProfile.dietaryRestrictions.every(restriction => 
      recipeFeatures.dietaryTags.includes(restriction.toLowerCase())
    );
  }
}